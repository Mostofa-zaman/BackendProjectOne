const express =require('express')
const router = express.Router()

// router.get('/greeting',(req,res)=>{
//     res.send("Hello Developers")
// })

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: Mostofa
 *               email:
 *                 type: string
 *                 example: mostofa@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: All fields are required
 *       500:
 *         description: Internal server error
 */

router.post("/register", async (req, res) => {
 

  res.status(201).send({
    success: true,
    message: "User registered successfully",
  });
});


module.exports = router