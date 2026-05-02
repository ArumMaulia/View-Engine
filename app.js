const express = require('express')
const expressLayouts = require('express-ejs-layouts');
const app = express()
const port = 3000


app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout/layout');

app.get('/', (req, res) => {
  const mahasiswa = [
    {
      nama: 'Arum Maulia',
      email: 'arum.maulia@example.com'
    },

    {
      nama: 'Hanif Maulia',
      email: 'hanif.maulia@example.com'
    },

    {
      nama: 'Prasetya Maulia',
      email: 'prasetya.maulia@example.com'
    }
  ];

  res.render('index', { 
    nama: 'Arum Maulia', 
    title: 'Home', 
    mahasiswa,
  });
});

app.get('/about', (req, res) => {
  res.render('about', { layout: 'layout/layout', title: 'About' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { layout: 'layout/layout', title: 'Contact' });
});

app.get('/product/:id', (req, res) => {
  res.render('product', { layout: 'layout/layout', id: req.params.id, category: req.query.category, title: 'Product' });
});

app.use('/', (req, res) => {
  res.status(404);
  res.render('404');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})




