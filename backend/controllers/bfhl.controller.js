const processData = require("../services/hierarchy.service");

exports.processHierarchy = (req, res) => {
  const result = processData(req.body.data || []);

  res.json({
    user_id: "sakshibansal",
    email_id: "sakshi1039.be23@chitkara.edu.in",
    college_roll_number: "2310991039",

    ...result
  });
};