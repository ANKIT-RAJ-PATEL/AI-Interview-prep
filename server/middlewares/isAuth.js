import jwt from "jsonwebtoken"
console.log("isAuth Hit");

const isAuth = async (req,res,next) => {
    console.log("isAuth hitted 2");
    try {
        let {token} = req.cookies
        console.log(req.cookies);
        console.log(req.cookies.token);

        if(!token){
            return res.status(400).json({message:"user does not have a token"})
        }
        const verifyToken = jwt.verify(token , process.env.JWT_SECRET)
        
        if(!verifyToken){
            return res.status(400).json({message:"user does not have a valid token"})
        }
        req.userId = verifyToken.userId
        console.log("Auth Passed");
        next()
   

    } catch (error) {
        console.log("Auth Failed");
        return res.status(500).json({message:`isAuth error ${error}`})
    }
    
}

export default isAuth