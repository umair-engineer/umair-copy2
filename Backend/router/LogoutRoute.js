import express from 'express'


const router= express.Router()


router.post("/logout", (req, res) => {
  res.clearCookie("jwtToken", {
    httpOnly: true,
    sameSite: "strict"
  });

  return res.status(200).json({
    success: true,
    msg: "Logout Successfully"
  });
});


export default router