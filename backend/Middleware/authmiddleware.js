const jwt = require('jsonwebtoken')
const db = require('../db')
const JWT_SECREAT = process.env.JWT_SECREAT

exports.verifyToken = (req,res,next)=>{
    const authHeader = req.header("Authorization")
    if(!authHeader){
        return res.status(401).json({message:"Authorization is have required"})
    }
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message:"Provice is Mobile"})
    }
    const token = authHeader.split(" ")[1]
    try {
        const decoded  = jwt.verify(token,JWT_SECREAT)
        req.user = decoded
        next()
    } catch (error) {
        console.error('Invalid Token No OR more',error)
        res.status(401).json({message:'Invalid Token No OR more'})
    }
}

exports.requireRole = (role) = (req,res,next)=>{
    try {
        if(req.user && req.user.role === role){
            return next()
        }
        res.status(403).json({message:"Not Your Role"})
    } catch (error) {
        console.error('Not Your Role',error)
        res.status(403).json({message:"Not Your Role"})
    }
}

exports.reqPw = async(req,res,next)=>{
    try {
        const id_member = req.user.id_member
        const role = req.user.role
        if(role !== 'ผู้รับการประเมินผล'){
            return
        }
        const [rows] = await db.query(`select statusPw from tb_member where id_member=?`,[id_member])
        if(rows[0]?.statusPw === 'n'){
            return res.status(400).json({message:'กรุณาเปลี่ยนรหัสผ่าน',statusPw:true})
        }
        next()
    } catch (error) {
        console.error('Error Check Password',error)
        res.status(500).json({message:"Error Check Password"})
    }
}