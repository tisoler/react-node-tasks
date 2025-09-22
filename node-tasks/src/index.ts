import express from 'express';

const app = express();
app.use(express.json());

app.get('/tasks', (req, res) => {
    res.send('Hello')
})

app.post('/tasks', (req, res) => {
    const { title, completed } = req.body;
})

app.put('/tasks/:id', (req, res) => {

})

app.delete('/tasks/:id', (req, res) => {

})

app.listen(3000, () => {
    console.log('Server running in port ', 3000);
})
