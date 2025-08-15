import express from "express";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());



const port = 4000;

app.get('/',(req,res)=>{
  res.render('index.ejs');
});

app.post('/profile', (req, res) => {
  const profileData = req.body;
  console.log(profileData);
  res.render('profile.ejs', profileData);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
