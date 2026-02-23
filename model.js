const express = require('express')
const app = express()
const port = 3000


let Gdata = [

    {
        id: "28",
        title: "Harry Potter",
        price: "28$",
    },

    {
        id: "27",
        title: "Gone with th wind",
        price: "30$",
    },

    {
        id: "26",
        title: "1984",
        price: "25$",
    },

    {
        id: "25",
        title: "Ender's Game",
        price: "24$",
    },

    {
        id: "25",
        title: "משהו לרוץ איתו",
        price: "23$",
    }

]

app.use(express.json());

//CRUD

app.get('/', (req, res) => {res.send('Hello World!')})

app.get('/book',
    (req.res) => {
        res.send(data)
    }
)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
