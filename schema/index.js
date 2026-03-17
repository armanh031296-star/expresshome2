const joi = require("joi")


const schemaRegister = joi.object({
    name: joi.string()
          .alphanum()
          .required(), 

          role:joi.string(),
          age:joi.number(),

                email : joi.string()
                  .required(),

                  password:joi.string()
                  .min(5)
                  .max(10)
                  .required()

                  

})



const schemaLogin = joi.object({
     email : joi.string()
                  .required(),

                  password:joi.string()
                  .min(5)
                  .max(10)
                  .required()
})




module.exports = {
    schemaLogin,
    schemaRegister
}