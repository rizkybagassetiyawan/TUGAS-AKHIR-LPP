const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const fs = require('fs').promises;
const path = require('path');

const { sequelize, Simulation, ParcelLog } = require('./models/Index');
const { SLAParcel, FragileParcel, JumboParcel } = require('./oop/JenisPaket');
const Parcel = require('./oop/Paket');
const { calculateWeightedEfficiency, calculateMovingAverage } = require('./utils/Analisis');

const app = express();
const PORT = 3000;
const EXPORT_FILE = path.join(__dirname, 'data', 'riwayat_backup.json');

app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'Layout');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

async function init() {
  await fs.mkdir(path.join(__dirname, 'data'), { recursive: true });
  await sequelize.sync({ alter: true });
}

app.get('/', async (req, res) => {
  try {
    const simulations = await Simulation.findAll({ order: [['createdAt', 'DESC']] });
    const satValues = simulations.map(s => s.satisfactionPct);
    const movingAvgSat = calculateMovingAverage(satValues, 3);
    res.render('Home', { totalSim: simulations.length, movingAvgSat, latest: simulations.slice(0, 3) });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

app.get('/simulation', (req, res) => {
  res.render('Simulasi');
});

app.post('/simulations', async (req, res) => {
  try {
    const { operatorName, mode, loadLevel, sortedCount, missedCount, satisfactionPct, rawScore, totalInvest, maxCombo } = req.body;
    const sCount = parseInt(sortedCount, 10) || 0;
    const mCount = parseInt(missedCount, 10) || 0;
    const sat = parseFloat(satisfactionPct) || 0;
    const load = parseInt(loadLevel, 10) || 1;

    const efficiencyScore = calculateWeightedEfficiency(sCount, mCount, sat, load);

    const sim = await Simulation.create({
      operatorName: operatorName || 'Operator',
      mode: mode || 'ai',
      loadLevel: load,
      sortedCount: sCount,
      missedCount: mCount,
      satisfactionPct: sat,
      rawScore: parseInt(rawScore, 10) || 0,
      efficiencyScore,
      totalInvest: parseInt(totalInvest, 10) || 0,
      maxCombo: parseInt(maxCombo, 10) || 0
    });

    const sampleParcels = [
      new Parcel('P-1', 'Jakarta'),
      new SLAParcel('P-2', 'Depok'),
      new FragileParcel('P-3', 'Bekasi'),
      new JumboParcel('P-4', 'Tangerang')
    ];

    for (const p of sampleParcels) {
      await ParcelLog.create({
        simulationId: sim.id,
        parcelType: p.constructor.name,
        region: p.region,
        status: mCount > 0 && p instanceof FragileParcel ? 'missed' : 'sorted',
        pointsEarned: p.calculatePoints()
      });
    }

    const allSims = await Simulation.findAll({ include: ParcelLog });
    await fs.writeFile(EXPORT_FILE, JSON.stringify(allSims, null, 2), 'utf-8');

    // Jika dikirim dari game (fetch JSON), balas JSON; kalau dari form, redirect
    if (req.headers['content-type']?.includes('application/json')) {
      return res.json({ ok: true, id: sim.id, efficiencyScore });
    }
    res.redirect('/results');
  } catch (err) {
    res.status(500).send('Gagal menyimpan simulasi: ' + err.message);
  }
});

app.get('/results', async (req, res) => {
  try {
    const simulations = await Simulation.findAll({
      include: ParcelLog,
      order: [['createdAt', 'DESC']]
    });
    const effValues = simulations.map(s => s.efficiencyScore).reverse();
    const smaEfficiency = calculateMovingAverage(effValues, 3);

    res.render('Result', { simulations, smaEfficiency });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

app.post('/simulations/:id/update', async (req, res) => {
  await Simulation.update(
    { operatorName: req.body.operatorName },
    { where: { id: req.params.id } }
  );
  res.redirect('/results');
});

app.post('/simulations/:id/delete', async (req, res) => {
  await Simulation.destroy({ where: { id: req.params.id } });
  res.redirect('/results');
});

init().then(() => {
  app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
});
