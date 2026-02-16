import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/form', (req, res) => {
  res.send(`
    <h2>Registration Form</h2>
    <form method="POST" action="http://localhost:3010/submit">
      <input type="text" name="name" placeholder="Name" required><br><br>
      <input type="email" name="email" placeholder="Email" required><br><br>
      <input type="password" name="password" placeholder="Password" required><br><br>
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post('/submit', (req, res) => {
  const { name, email, password } = req.body;
  res.send(`Name: ${name} <br>Email: ${email}`);
});

app.listen(3010, () => {
  console.log("Backend running on 3010");
});
