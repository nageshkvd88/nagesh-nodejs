const Employee = require('../models/Employ')

const crEmps = async (req, resp) =>{
    try{
        const {name, email, phone, city} = req.body

        const emp = new Employee({
            name, email, city, phone
        })
        await emp.save()
        resp.status(201).json({
            message: "Employee created successfully",
            employee: emp,
    })
    }
    catch(error){
        console.log("Error Getting")
        resp.status(500).json({massage: "server error"})
    }
}

module.exports = {crEmps}