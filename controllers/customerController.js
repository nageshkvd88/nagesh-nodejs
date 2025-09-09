const Customer = require("../models/Customer");

const createCustomerInfo = async (req, res) => {
  try {
    const {
      applicantename,
      email,
      phone,
      dob,
      gender,
      fname,
      mname,
      address,
      accoutnumber,
      branchname,
      occupation,
      nomineename,
      pincode,
      city,
      state,
    } = req.body;

    const customerData = new Customer({
      applicantename,
      email,
      phone,
      dob,
      gender,
      fname,
      mname,
      address,
      accoutnumber,
      branchname,
      occupation,
      nomineename,
      pincode,
      city,
      state,
    });

    await customerData.save();

    res.status(201).json(customerData);
  } catch (error) {
    console.error("Error creating customer:", error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        message: `Duplicate value for field: ${field} (${error.keyValue[field]}). Please use a different ${field}.`,
      });
    }

    res.status(500).json({ message: error.message }); // show real error
  }
};

module.exports = { createCustomerInfo };
