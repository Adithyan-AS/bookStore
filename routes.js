const express = require("express");
const {
  registerUser,
  loginUser,
  googleLogin,
  getUserDetails,
  updateProfile,
  getAllUsers,
} = require("./Controllers/AuthController");
const JWTMiddleware = require("./Controllers/middlewares/JWTMiddleware");
const multerConfig = require("./Controllers/middlewares/multerMiddleware");
const {
  addBook,
  getAllBooks,
  getLimitedBooks,
  getSingleBook,
  buybook,
  bookStatus,
  purchaseStatus,
} = require("./Controllers/middlewares/BookController");
const jwtAdminMiddleware = require("./Controllers/middlewares/JWTAdminMiddleware");

const router = express.Router();
//user
router.post("/registerUser", registerUser);

router.post("/loginUser", loginUser);

router.post("/googleLogin", googleLogin);

router.get("/getUserDetails", JWTMiddleware, getUserDetails);

router.put(
  "/:id/updateUser",
  JWTMiddleware,
  multerConfig.single("proPic"),
  updateProfile,
);

router.get('/getAllUsers',jwtAdminMiddleware,getAllUsers)

//book
router.post(
  "/addBook",
  JWTMiddleware,
  multerConfig.array("uploadedImages"),
  addBook,
);

router.get("/getAllBooks", JWTMiddleware, getAllBooks);

router.get("/getLimitedBooks", getLimitedBooks);

router.get("/:id/getSingleBook", JWTMiddleware, getSingleBook);

router.patch("/:id/makepayment",JWTMiddleware,buybook)
router.get("/bookStatus",JWTMiddleware,bookStatus)
router.get('/purchaseStatus', JWTMiddleware, purchaseStatus)

module.exports = router;
