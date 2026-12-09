// module
const mysql = require('mysql2');

const DB_CONFIG = {
   host: process.env.DB_HOST || 'localhost',
   user: process.env.DB_USER || 'root',
   password: process.env.DB_PASSWORD || '',
   database: process.env.DB_NAME || 'hotel',
   port: Number(process.env.DB_PORT || 3306)
};

// MySQL connection helper
function createDBConnection() {
   return mysql.createConnection(DB_CONFIG);
}


// authentication check
exports.authentication = (req, res, next) => {

   if (req.session.mail != undefined) {
      next();
   }
   else {
      res.render('user/home', { user: "" });
   }
};


// show the home page
exports.getHome = (req, res, next) => {

   if (req.session.mail != undefined) {
      return res.render('user/home', { user: req.session.mail });
   }
   else {
      return res.render('user/home', { user: "" });
   }
};


// show the login page
exports.getLogin = (req, res, next) => {
   res.render('user/loginAccount', {
      user: "",
      msg: [],
      err: []
   });
};


// post login
exports.postLogin = (req, res, next) => {

   var connectDB = createDBConnection();

   var data = "SELECT * FROM user " +
      "WHERE email = " + mysql.escape(req.body.mail) +
      " AND password = " + mysql.escape(req.body.pass);

   connectDB.query(data, (err, result) => {

      if (err) {
         console.log("LOGIN DATABASE ERROR:", err);
         return res.status(500).send("Login Database Error: " + err.message);
      }

      if (result.length) {

         req.session.mail = result[0].email;

         res.render('user/home', {
            user: result[0].email
         });

      }
      else {

         res.render('user/loginAccount', {
            user: "",
            msg: [],
            err: ["Please Check Your information again"]
         });

      }

      connectDB.end();
   });
};


// show create account page
exports.getCreateAccount = (req, res, next) => {

   res.render('user/createAccount', {
      user: "",
      msg: [],
      err: []
   });

};


// create account
exports.postCreateAccount = (req, res, next) => {

   var connectDB = createDBConnection();

   var p1 = req.body.pass;
   var p2 = req.body.con_pass;

   // check password
   if (p1 != p2) {

      connectDB.end();

      return res.render("user/createAccount", {
         user: "",
         msg: [],
         err: ["Password Doesn't Match"]
      });

   }

   var data = "INSERT INTO user " +
      "VALUES (" +
      mysql.escape(req.body.name) + "," +
      mysql.escape(req.body.mail) + "," +
      mysql.escape(req.body.phone) + "," +
      mysql.escape(p1) +
      ")";

   console.log("CREATE ACCOUNT QUERY:", data);

   connectDB.query(data, (err, result) => {

      if (err) {

         console.log("CREATE ACCOUNT DATABASE ERROR:", err);

         connectDB.end();

         return res.status(500).send(
            "Create Account Database Error: " + err.message
         );

      }

      console.log("Account created successfully!");

      connectDB.end();

      res.render('user/loginAccount', {
         user: "",
         msg: ["Account Created Successfully"],
         err: []
      });

   });

};


// get category
exports.getCategory = (req, res, next) => {

   res.render('user/category', {
      user: req.session.mail
   });

};


// post category
exports.postCategory = (req, res, next) => {

   var connectDB = createDBConnection();

   var data = "SELECT * FROM category " +
      "WHERE name = " + mysql.escape(req.body.cat) +
      " AND type = " + mysql.escape(req.body.type) +
      " AND available > 0";

   connectDB.query(data, (err, result) => {

      if (err) {

         console.log("CATEGORY DATABASE ERROR:", err);

         connectDB.end();

         return res.status(500).send(
            "Category Database Error: " + err.message
         );

      }

      connectDB.end();

      return res.render('user/showCategory', {
         user: req.session.mail,
         rooms: result
      });

   });

};


// get booking data
exports.postBooking = (req, res, next) => {

   res.render('user/bookingConfirm.ejs', {
      user: req.session.mail,
      name: req.body.name,
      type: req.body.type,
      cost: req.body.cost
   });

};


// post status request
exports.postStatus = (req, res, next) => {

  var connectDB = createDBConnection();

   var date = req.body.date;

   var data = "INSERT INTO bookingstatus " +
      "VALUES (" +
      mysql.escape(req.session.mail) + "," +
      mysql.escape(req.body.name) + "," +
      mysql.escape(req.body.type) + "," +
      mysql.escape(req.body.roomWant) + "," +
      mysql.escape(0) + "," +
      mysql.escape(date) +
      ")";

   var data1 = "SELECT * FROM bookingstatus " +
      "WHERE email = " + mysql.escape(req.session.mail);

   connectDB.query(data, (err, result) => {

      if (err) {

         console.log("BOOKING DATABASE ERROR:", err);

         connectDB.end();

         return res.status(500).send(
            "Booking Database Error: " + err.message
         );

      }

      connectDB.query(data1, (err1, result) => {

         if (err1) {

            console.log("STATUS DATABASE ERROR:", err1);

            connectDB.end();

            return res.status(500).send(
               "Status Database Error: " + err1.message
            );

         }

         for (let i in result) {

            var a = result[i].date;

            if (a) {
               a = a.toString();
               result[i].date = a.slice(0, 15);
            }

         }

         connectDB.end();

         res.render('user/statusShow', {
            user: req.session.mail,
            msg: "Your booking is placed",
            err: "",
            data: result
         });

      });

   });

};


// get status
exports.getShowStatus = (req, res, next) => {

   var connectDB = createDBConnection();

   var data = "SELECT * FROM bookingstatus " +
      "WHERE email = " + mysql.escape(req.session.mail);

   connectDB.query(data, (err, result) => {

      if (err) {

         console.log("STATUS DATABASE ERROR:", err);

         connectDB.end();

         return res.status(500).send(
            "Status Database Error: " + err.message
         );

      }

      for (let i in result) {

         var a = result[i].date;

         if (a) {
            a = a.toString();
            result[i].date = a.slice(0, 15);
         }

      }

      connectDB.end();

      if (result.length < 1) {

         res.render('user/statusShow', {
            user: req.session.mail,
            msg: "",
            err: "You dont have any data",
            data: result
         });

      }
      else {

         res.render('user/statusShow', {
            user: req.session.mail,
            msg: "",
            err: "",
            data: result
         });

      }

   });

};


// delete booking request
exports.deleteBooking = (req, res, next) => {

   var connectDB = createDBConnection();

   var data = "DELETE FROM bookingstatus " +
      "WHERE email = " + mysql.escape(req.body.mail) +
      " AND type = " + mysql.escape(req.body.type) +
      " AND category = " + mysql.escape(req.body.cat) +
      " AND roomWant = " + mysql.escape(req.body.want);

   connectDB.query(data, (err, result) => {

      if (err) {

         console.log("DELETE BOOKING DATABASE ERROR:", err);

         connectDB.end();

         return res.status(500).send(
            "Delete Booking Database Error: " + err.message
         );

      }

      connectDB.end();

      next();

   });

};


// show contact page
exports.getContact = (req, res, next) => {

   if (req.session.mail == undefined) {

      res.render('user/contact', {
         user: ""
      });

   }
   else {

      res.render('user/contact', {
         user: req.session.mail
      });

   }

};


// logout
exports.logout = (req, res, next) => {

   req.session.destroy();

   res.render('user/home', {
      user: ""
   });

};
