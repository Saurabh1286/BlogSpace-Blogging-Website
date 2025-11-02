import { HelpCircle } from "lucide-react";
import { Author } from "../schema/post.js"
import crypto from 'crypto';
import { configDotenv } from "dotenv";
const hasher256 = (buffer) => {
    const hashFunc = crypto.createHash('sha256');
    hashFunc.update(buffer);
    const hex = hashFunc.digest('hex');
    return hex;
}

export const loginAccount = async (req, res) => {
    console.log("Logging in");
    const {user, pwd} = req.body;
    if (!user || !pwd) {
        return res.status(400).json({ msg: "Bruh send good shit" });
    }
    try{
        const account = await Author.findOne({$and: [{username: user, pwdHash: pwd}]});
        if (!account) {
            return res.status(401).json({ msg: "Invalid username or password" });
        }
        console.log(account);
        // Successful login
        return res.status(200).json({
            msg: "Login successful",
            account: account,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ msg: "Internal server error" });
    }
};

export const createAccount = async (req, res) => {
    const {pwd, user, name} = req.body;
    const id = crypto.randomUUID();
    try{
        const newAccount = await Author.create({
            id: id,
            pwdHash: pwd,
            username: user,
            pen_name: name,
        }) 
        console.log(newAccount);
        return res.status(200).json({
            msg: "Account Creation Successful",
            account: newAccount,
        });
    }catch(err){
        return res.status(500).json({err: `Account Creation Failed: ${err}`});
    }
}

export const updateAuthor = async (req, res) => {
    const {id} = req.params;
    const {pen_name, bio} = req.body;
    if(!id || !pen_name || !bio) {
        console.log("Pen: ", pen_name, "id: ", id, "Bio: ", bio);
        return res.status(400).json({message: "Missing Data"});
    }
    try{
        const upd = await Author.findOneAndUpdate(
            {id: id},
            {pen_name: pen_name, bio: bio.trim()},
            {new: true}
        );
        console.log("Updated doc: ", upd);
        return res.status(200).json({message: "Updated successfully", post: upd});
    } catch (err) { 
        return res.status(400).json({message: err});
    }
}

export const updateAvatar = async (req, res) => {
    const { id, imgUrl } = req.body;
    try{
        console.log('Updating avatar');
        const author = await Author.findOneAndUpdate(
            {id: id},
            {avatar: imgUrl},
            {new: true}
        );
        console.log("Author found: ", author);
        return res.status(200).json({message: "Avatar updated", author});
    } catch (err){
        return res.status(404).json({message: "Error updating Avatar"});
    }
}