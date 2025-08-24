const express = require('express')
const app = express()
const path = require('path')
const userModel = require('./Models/user')
app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {

    res.render("home")
})

app.post("/create", async (req, res) => {

    const { name, email, image } = req.body
    const userData = await userModel.create({
        name,
        email,
        image
    })
    console.log(userData)
    // console.log(req.body)
    res.redirect("/Show")
})
app.get("/Show", async (req, res) => {
    // const userDataShow = await userModel.deleteMany({email:"dkpssurajrajput@lookout.com"})
    const userDataShow = await userModel.find()
    console.log(userDataShow)
    // console.log(req.body)
    res.render("show", { userDataShow })
})

app.get("/del/:_id", async (req, res) => {
    const DeletedUser = await userModel.findOneAndDelete({ _id: req.params._id })
    console.log("This User Has Benn Deleted", DeletedUser)
    res.redirect("/Show")
})

app.get("/edit/:_id", async (req, res) => {
    // let {}
    const DeletedUser = await userModel.findOne({ _id: req.params._id })
    
    res.render("updared", { DeletedUser })
})


app.post("/update/:_id", async (req, res) => {
    let {name,email,image} = req.body 
    const UpdatedData = await userModel.findOneAndUpdate({ _id: req.params._id },{name,email,image},{new:true})
    console.log("This User Has Benn Updeted", UpdatedData)
    res.redirect("/Show")
})





// app.get("/showData", async (req, res) => {
//     let dataShow = await userModel.find()
//     console.log(dataShow)

//     res.render('show', { dataShow })
// })

app.listen(3000)