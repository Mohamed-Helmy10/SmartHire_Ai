import bcrypt from "bcrypt";

export function sendResponse(res, code, success, message, data = []){
    res.status(code).json({success, message, data});
};

export async function hashPass(pass){
    const saltRound = 10;
    const hashed = await bcrypt.hash(pass, saltRound);
    return hashed;
}

export async function isPassValid(enteredPass, savedPass){
    return await bcrypt.compare(enteredPass, savedPass);
}