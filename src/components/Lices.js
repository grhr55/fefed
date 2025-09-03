const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const app = express()

dotenv.config();
app.use(cors());
app.use(express.json());

// подключение к MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Mon подключена'))
  .catch(err => console.log('Ошибка подключения к MongoDB:', err));

// схема реакции
const LiceSchema = new mongoose.Schema({
  likeCount: { type: Number, required: false },
  dizlace: { type: Number, required: false },
  coment: { type: String, required: false },
  views: { type: Number, required: true }
  
}, { timestamps: true });

const Lices = mongoose.model('Lices', LiceSchema);

// получить все реакции
app.get('/lice', async (req, res) => {
  let data = await Lices.find();
  
  // если базы пусты, создаем один объект
  if (data.length === 0) {
    const newData = await Lices.create({likeCount:0,dizlace:0,coment:'',views:0});
    data = [newData];
  }

  res.json(data); // теперь всегда массив
});


// обновить или создать реакцию
app.post('/reaction', async (req, res) => {
  const { likeCount, dizlace, coment ,views} = req.body; 
  const updated = await Lices.findOneAndUpdate(
    {},
    { likeCount, dizlace, coment , views },
    { new: true, upsert: true }
  );
  res.json(updated);
});




module.exports = app;
