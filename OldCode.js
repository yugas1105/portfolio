//InternshipController.js
import mongoose from "mongoose";
import { Industry } from "../models/IndustrySchema.js";
import { InternshipPosting } from "../models/InternshipPostingSchema.js";
import { Internship } from "../models/InternshipSchema.js";

//InternshipPosting Controller
// const createInternshipPosting = async (req, res) => {
//   let reqdata = req.body;
//   try {
//     let result = await InternshipPosting.create(reqdata);
//     res.status(200).json({
//       data: result,
//       message: "Internship Posts Added Successfully",
//     });
//   } catch (error) {
//     res.status(500).json(error);
//   }
// };

const createInternshipPosting = async (req, res) => {
  try {
    const {
      companyId,
      title,
      description,
      collegeFacing,
      location,
      remote,
      slots,
      durationWeeks,
      startDate,
      endDate,
      creditPoints,
      stipend,
      applicationDeadline,
      additionalDocsRequired,
      workflow,
      status,
      tags,
    } = req.body;

    // Validate companyId
    if (!companyId || !mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({
        success: false,
        message: "Valid companyId is required",
      });
    }

    // Check whether Industry exists
    const companyExists = await Industry.findById(companyId);

    if (!companyExists) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    // Create posting
    const result = await InternshipPosting.create({
      company: companyId,
      title,
      description,
      collegeFacing: collegeFacing || undefined,
      location,
      remote,
      slots,
      durationWeeks,
      startDate,
      endDate,
      creditPoints,
      stipend,
      applicationDeadline,
      additionalDocsRequired,
      workflow,
      status: status || "draft",
      tags,
    });

    return res.status(201).json({
      success: true,
      message: "Internship posting created successfully",
      data: result,
    });
  } catch (error) {
    console.error("Create Internship Posting Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const fetchInternshipPosting = async (req, res) => {
  try {
    let result = await InternshipPosting.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchInternshipPostingByCompanyId = async (req, res) => {
  try {
    const { companyId } = req.body;

    if (!companyId) {
      return res.status(400).json({
        success: false,
        message: "Company ID is required",
      });
    }

    const postings = await InternshipPosting.find({
      company: companyId,
    })
      .populate("company", "name")
      .populate("collegeFacing", "name code")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: postings,
    });
  } catch (error) {
    console.error("Fetch postings error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateInternshipPosting = async (req, res) => {
  try {
    const { internshipPostingId, ...updateData } = req.body;

    const result = await InternshipPosting.findByIdAndUpdate(
      internshipPostingId,
      { $set: updateData },
      { new: true, runValidators: true },
    );

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: result,
      message: "Internship Posting updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating user",
      error: error.message,
    });
  }
};

const updateInternshipPostingStatus = async (req, res) => {
  try {
    const { internshipPostingId, status } = req.body;

    // Validate required fields
    if (!internshipPostingId || !status) {
      return res.status(400).json({
        success: false,
        message: "Internship Posting ID and status are required",
      });
    }

    // Validate status
    const allowedStatus = ["draft", "published", "closed", "archived"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    // Update status
    const result = await InternshipPosting.findByIdAndUpdate(
      internshipPostingId,
      { $set: { status } },
      { new: true, runValidators: true },
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Internship posting not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Internship posting ${status} successfully`,
      data: result,
    });
  } catch (error) {
    console.error("Update Posting Status Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteInternshipPosting = async (req, res) => {
  try {
    let { internshipPostingId } = req.body;
    let result = await InternshipPosting.findByIdAndDelete({
      _id: internshipPostingId,
    });
    res.status(200).json({
      message: "Internship Posts Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//Internship Controller
const createInternship = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Internship.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Internship Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchInternship = async (req, res) => {
  try {
    let result = await Internship.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateInternship = async (req, res) => {
  try {
    const { internshipId, ...internshipData } = req.body;

    const result = await Internship.findByIdAndUpdate(
      internshipId,
      { $set: internshipData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "Internship updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Internship",
      error: error.message,
    });
  }
};

let deleteInternship = async (req, res) => {
  try {
    let { internshipId } = req.body;
    let result = await Internship.findByIdAndDelete({
      _id: internshipId,
    });
    res.status(200).json({
      message: "Internships Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const getMyInternshipPostings = async (req, res) => {
  try {
    const { companyId } = req.body;

    if (!companyId) {
      return res.status(400).json({
        success: false,
        message: "Company ID is required",
      });
    }

    const postings = await InternshipPosting.find({
      company: companyId,
    })
      .populate("company", "name")
      .populate("collegeFacing", "name code")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: postings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  createInternshipPosting,
  fetchInternshipPosting,
  deleteInternshipPosting,
  updateInternshipPosting,
  createInternship,
  fetchInternship,
  deleteInternship,
  updateInternship,
  updateInternshipPostingStatus,
  fetchInternshipPostingByCompanyId,
  getMyInternshipPostings,
};


//AuthController.js
import { User } from "../models/UserSchema.js";
import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import { Industry } from "../models/IndustrySchema.js";
import { Auditlog } from "../models/AuditlogSchema.js";
import { Survey } from "../models/SurveySchema.js";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

//User Controller
let createUser = async (req, res) => {
  let reqData = req.body;
  try {
    let { password } = reqData;
    let saltKey = await bcrypt.genSalt(10);
    let encryptedPassword = await bcrypt.hash(password, saltKey);
    let filePath = req.file ? req.file.path.replace(/\\/g, "/") : null;
    let result = await User.create({
      ...reqData,
      password: encryptedPassword,
      profileImage: filePath,
    });
    res.status(200).json({
      data: result,
      message: "User Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const getProfileByRole = async (role, userId) => {
  console.log(role, userId);
  switch (role) {
    case "student":
      return await Student.findOne({ user: userId });
    case "college":
      return await College.findOne({ facultyContacts: userId });
    case "industry":
      return await Industry.findOne({ contactPerson: userId });
    // case "faculty":
    //   return await Faculty.findOne({ user: userId });
    // case "govt":
    //   return await Govt.findOne({ user: userId });

    default:
      return null;
  }
};

let doLogin = async (req, res) => {
  let { email, password } = req.body;

  try {
    let logedUser = await User.findOne({ email });

    if (!logedUser) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    let isMatch = await bcrypt.compare(password, logedUser.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    const profileData = await getProfileByRole(logedUser.role, logedUser._id);

    // Optional: convert to plain object before adding extra keys
    const userObj = logedUser.toObject();

    console.log(profileData);
    return res.status(200).json({
      data: {
        ...userObj,
        profileKey: profileData ? profileData.toObject() : null,
      },
      message: "Login Successful",
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const fetchUser = async (req, res) => {
  try {
    let result = await User.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateUser = async (req, res) => {
  try {
    const { userId, ...updateData } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const result = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true },
    );

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: result,
      message: "User updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating user",
      error: error.message,
    });
  }
};

let deleteUser = async (req, res) => {
  try {
    let { userId } = req.body;
    let result = await User.findByIdAndDelete({ _id: userId });
    res.status(200).json({
      message: "User Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateProfileImage = async (req, res) => {
  try {
    const { userId } = req.body;

    const filePath = req.file.path.replace(/\\/g, "/");

    const user = await User.findByIdAndUpdate(
      userId,
      { profileImage: filePath },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile image updated successfully",
      profileImage: user.profileImage,
      // user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to update profile image",
      error: error.message,
    });
  }
};

//Create Faculty User
const createFacultyUserWithCollege = async (req, res) => {
  try {
    const { name, email, password, phone, collegeId, meta, twoFA, FCMToken } =
      req.body;

    if (!name || !email || !password || !collegeId) {
      return res.status(400).json({
        message: "name, email, password and collegeId are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return res.status(400).json({
        message: "Invalid collegeId format",
      });
    }

    const college = await College.findById(collegeId);
    if (!college) {
      return res.status(404).json({
        message: "College not found",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const profileImage = req.file ? req.file.path.replace(/\\/g, "/") : "";

    const facultyUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "faculty",
      profileImage,
      meta,
      twoFA,
      FCMToken,
      verified: true,
    });

    if (!Array.isArray(college.facultyContacts)) {
      college.facultyContacts = [];
    }

    college.facultyContacts.push(facultyUser._id);
    await college.save();

    res.status(201).json({
      message: "Faculty user created and linked with college successfully",
      faculty: {
        _id: facultyUser._id,
        name: facultyUser.name,
        email: facultyUser.email,
        phone: facultyUser.phone,
        profileImage: facultyUser.profileImage,
      },
      college: {
        _id: college._id,
        name: college.name,
      },
    });
  } catch (error) {
    console.error("Create Faculty Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

const fetchFacultyByCollege = async (req, res) => {
  try {
    const { collegeId } = req.body;

    if (!collegeId) {
      return res.status(400).json({ message: "collegeId is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return res.status(400).json({ message: "Invalid collegeId format" });
    }

    // Get college (only to read faculty IDs)
    const college = await College.findById(collegeId).select("facultyContacts");

    if (!college) {
      return res.status(404).json({ message: "College not found" });
    }

    // Fetch ONLY faculty users
    const facultyList = await User.find({
      _id: { $in: college.facultyContacts },
      role: "faculty",
    }).select("name email phone profileImage meta FCMToken");

    res.status(200).json({
      data: facultyList,
      message: "Faculty fetched successfully",
    });
  } catch (error) {
    console.error("Fetch Faculty Error:", error);
    res.status(500).json({
      message: "Failed to fetch faculty",
    });
  }
};

//Auditlog Controller
const createAuditLog = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Auditlog.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Auditlog Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchAuditLog = async (req, res) => {
  try {
    let result = await Auditlog.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateAuditLog = async (req, res) => {
  try {
    const { auditlogId, ...updateData } = req.body;

    const result = await Auditlog.findByIdAndUpdate(
      auditlogId,
      { $set: updateData },
      { new: true, runValidators: true },
    );

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: result,
      message: "Auditlog updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Auditlog",
      error: error.message,
    });
  }
};

let deleteAuditLog = async (req, res) => {
  try {
    let { auditlogId } = req.body;
    let result = await Auditlog.findByIdAndDelete({ _id: auditlogId });
    res.status(200).json({
      message: "Auditlog Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//Survey Controller
const createSurvey = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Survey.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Survey Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSurvey = async (req, res) => {
  try {
    let result = await Survey.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSurvey = async (req, res) => {
  try {
    const { surveyId, ...surveyData } = req.body;

    const result = await Survey.findByIdAndUpdate(
      surveyId,
      { $set: surveyData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "Survey updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Survey",
      error: error.message,
    });
  }
};

let deleteSurvey = async (req, res) => {
  try {
    let { surveyId } = req.body;
    let result = await Survey.findByIdAndDelete({ _id: surveyId });
    res.status(200).json({
      message: "Survey Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export {
  createUser,
  doLogin,
  fetchUser,
  updateUser,
  deleteUser,
  createAuditLog,
  fetchAuditLog,
  updateAuditLog,
  deleteAuditLog,
  createSurvey,
  fetchSurvey,
  deleteSurvey,
  updateSurvey,
  updateProfileImage,
  createFacultyUserWithCollege,
  fetchFacultyByCollege,
};

//CollegeController.js
import { College } from "../models/CollegeSchema.js";
import { Certification } from "../models/CertificateSchema.js";
import { SkillModule } from "../models/SkillModuleSchema.js";
import { SkillAssignment } from "../models/SkillAssignmentSchema.js";
import { SkillSubmission } from "../models/SkillSubmissionSchema.js";

//College Controller
const createCollege = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await College.create(reqData);
    res.status(200).json({
      data: result,
      message: "College Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchCollege = async (req, res) => {
  try {
    let result = await College.find().populate("facultyContacts", "name");
    res.status(200).json({
      data: result,
      message: "College Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchProfileById = async (req, res) => {
  let { facultyId } = req.body;

  try {
    if (!facultyId) {
      return res.status(400).json({
        message: "facultyId is required",
      });
    }

    const result = await College.findOne({
      facultyContacts: facultyId,
    }).populate("facultyContacts", "name");

    res.status(200).json({
      data: result,
      message: "Faculty Profile Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateCollege = async (req, res) => {
  try {
    const { collegeId, ...collegeData } = req.body;

    const result = await College.findByIdAndUpdate(
      collegeId,
      { $set: collegeData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "College updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating college",
      error: error.message,
    });
  }
};

let deleteCollege = async (req, res) => {
  try {
    let { collegeId } = req.body;
    let result = await User.findByIdAndDelete({ _id: collegeId });
    res.status(200).json({
      message: "College Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//Certificate Controller
const createCertificate = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await Certification.create(reqData);
    res.status(200).json({
      data: result,
      message: "Certificate Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchCertificate = async (req, res) => {
  try {
    let result = await Certification.find();
    res.status(200).json({
      data: result,
      message: "Certification Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateCertificate = async (req, res) => {
  try {
    const { certificationId, ...certificationData } = req.body;

    const result = await Certification.findByIdAndUpdate(
      certificationId,
      { $set: certificationData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "Certificate updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating certification",
      error: error.message,
    });
  }
};

let deleteCertificate = async (req, res) => {
  try {
    let { certificationId } = req.body;
    let result = await Certification.findByIdAndDelete({
      _id: certificationId,
    });
    res.status(200).json({
      message: "Certification Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//SkillModule Controller
const createSkillModule = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await SkillModule.create(reqData);
    res.status(200).json({
      data: result,
      message: "Skill Module Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillModule = async (req, res) => {
  try {
    let result = await SkillModule.find();
    res.status(200).json({
      data: result,
      message: "SkillModule Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillModulesByFaculty = async (req, res) => {
  try {
    const { facultyId } = req.body;

    const result = await SkillModule.find({ author: facultyId });

    res.status(200).json({
      data: result,
      message: "Faculty Skill Modules Fetched!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching modules",
      error,
    });
  }
};

const updateSkillModule = async (req, res) => {
  try {
    const { skillModuleId, ...skillModuleData } = req.body;

    const result = await SkillModule.findByIdAndUpdate(
      skillModuleId,
      { $set: skillModuleData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "SkillModule updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating SkillModule",
      error: error.message,
    });
  }
};

let deleteSkillModule = async (req, res) => {
  try {
    let { skillModuleId } = req.body;
    let result = await SkillModule.findByIdAndDelete({
      _id: skillModuleId,
    });
    res.status(200).json({
      message: "Skill Module Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// Skill Assignment Controllers

const createSkillAssignment = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await SkillAssignment.create(reqData);
    res.status(200).json({
      data: result,
      message: "Skill Assigned!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillAssignment = async (req, res) => {
  try {
    let result = await SkillAssignment.find();
    res.status(200).json({
      data: result,
      message: "SkillModule Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillAssignmentByStudent = async (req, res) => {
  try {
    const { studentId } = req.body;

    console.log(studentId);
    const result = await SkillAssignment.find({ student: studentId })
      .populate("skillModule")
      .populate("assignedBy");

    res.status(200).json({
      data: result,
      message: "Assigned Skills Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSkillAssignment = async (req, res) => {
  try {
    const { skillAssignmentId, ...skillAssignmentData } = req.body;

    const result = await SkillAssignment.findByIdAndUpdate(
      skillAssignmentId,
      { $set: skillAssignmentData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "Assigned Skills updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Skill Assignments",
      error: error.message,
    });
  }
};

let deleteSkillAssignment = async (req, res) => {
  try {
    let { skillAssignmentId } = req.body;
    let result = await SkillAssignment.findByIdAndDelete({
      _id: skillAssignmentId,
    });
    res.status(200).json({
      message: "Skill Assignment Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// Skill Submission Controllers

// const createSkillSubmission = async (req, res) => {
//    let reqData = req.body;
//   try {
//     let result = await SkillSubmission.create(reqData);
//     res.status(200).json({
//       data: result,
//       message: "Skill Submitted!",
//     });
//   } catch (error) {
//     res.status(500).json(error);
//   }
// }

// const createSkillSubmission = async (req, res) => {
//   try {
//     const { assignment, student, questionId, answer } = req.body;

//     let submission = await SkillSubmission.findOne({
//       assignment,
//       student,
//     });

//     if (!submission) {
//       submission = await SkillSubmission.create({
//         assignment,
//         student,
//         responses: [{ questionId, answer }],
//       });
//     } else {
//       const existingResponse = submission.responses.find(
//         (res) => res.questionId.toString() === questionId
//       );

//       if (existingResponse) {
//         existingResponse.answer = answer;
//       } else {
//         submission.responses.push({ questionId, answer });
//       }

//       await submission.save();
//     }

//     res.status(200).json({
//       data: submission,
//       message: "Answer upserted successfully!",
//     });
//   } catch (error) {
//     res.status(500).json(error);
//   }
// };

// const createSkillSubmission = async (req, res) => {
//   try {
//     const { assignment, student, questionId, answer } = req.body;

//     //  Step 1: update existing answer
//     let result = await SkillSubmission.findOneAndUpdate(
//       {
//         assignment,
//         student,
//         "responses.questionId": questionId,
//       },
//       {
//         $set: {
//           "responses.$.answer": answer,
//         },
//       },
//       {
//         new: true,
//       },
//     );

//     //  Step 2: if not found, insert new response
//     if (!result) {
//       result = await SkillSubmission.findOneAndUpdate(
//         {
//           assignment,
//           student,
//         },
//         {
//           $setOnInsert: {
//             assignment,
//             student,
//           },
//           $push: {
//             responses: { questionId, answer },
//           },
//         },
//         {
//           new: true,
//           upsert: true,
//         },
//       );
//     }

//     res.status(200).json({
//       data: result,
//       message: "Answer saved successfully!",
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Something went wrong",
//       error,
//     });
//   }
// };

const createSkillSubmission = async (req, res) => {
  try {
    const { assignment, student, questionId, answer } = req.body;

    let submission = await SkillSubmission.findOne({ assignment, student });

    if (!submission) {
      // create new
      submission = await SkillSubmission.create({
        assignment,
        student,
        responses: [
          {
            questionId,
            answer,
            isResponse: true, // set true
          },
        ],
      });
    } else {
      const existingResponse = submission.responses.find(
        (r) => r.questionId.toString() === questionId,
      );

      if (existingResponse) {
        existingResponse.answer = answer;
        existingResponse.isResponse = true; //  update
      } else {
        submission.responses.push({
          questionId,
          answer,
          isResponse: true, //  set
        });
      }

      //  get actual total questions
      const assignmentData =
        await SkillAssignment.findById(assignment).populate("skillModule");

      const totalQuestions = assignmentData.skillModule.assessments.length;

      //  count answered
      const answeredQuestions = submission.responses.filter(
        (r) => r.isResponse,
      ).length;

      //  final submit condition
      if (answeredQuestions === totalQuestions) {
        submission.isSubmitted = true;

        //  set only once
        if (!submission.submittedAt) {
          submission.submittedAt = new Date();
        }
      } else {
        submission.isSubmitted = false;
      }

      await submission.save();
    }

    res.status(200).json({
      data: submission,
      message: "Answer saved successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error,
    });
  }
};

const fetchSkillSubmission = async (req, res) => {
  try {
    let result = await SkillSubmission.find();
    res.status(200).json({
      data: result,
      message: "Skill Submission Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillSubmissionByStudent = async (req, res) => {
  const { studentId } = req.body;

  try {
    let result = await SkillSubmission.find({ student: studentId }).populate({
      path: "assignment",
      populate: {
        path: "skillModule",
      },
    });

    res.status(200).json({
      data: result,
      message: "Submission Details Fetched By Student!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateSkillSubmission = async (req, res) => {
  try {
    const { skillSubmissionId, ...skillSubmissionData } = req.body;

    const result = await SkillSubmission.findByIdAndUpdate(
      skillSubmissionId,
      { $set: skillSubmissionData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "Skills Submitted updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Skill Submission",
      error: error.message,
    });
  }
};

let deleteSkillSubmission = async (req, res) => {
  try {
    let { skillSubmissionId } = req.body;
    let result = await SkillSubmission.findByIdAndDelete({
      _id: skillSubmissionId,
    });
    res.status(200).json({
      message: "Skill Submission Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export {
  createCollege,
  fetchCollege,
  fetchProfileById,
  updateCollege,
  deleteCollege,
  createCertificate,
  fetchCertificate,
  updateCertificate,
  deleteCertificate,
  createSkillModule,
  fetchSkillModule,
  fetchSkillModulesByFaculty,
  updateSkillModule,
  deleteSkillModule,
  createSkillAssignment,
  fetchSkillAssignment,
  fetchSkillAssignmentByStudent,
  updateSkillAssignment,
  deleteSkillAssignment,
  createSkillSubmission,
  fetchSkillSubmission,
  fetchSkillSubmissionByStudent,
  updateSkillSubmission,
  deleteSkillSubmission,
};

//IndustryController.js
import { Industry } from "../models/IndustrySchema.js";
import { Assessment } from "../models/AssessmentSchema.js";

//Industry Controller
const createIndustry = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Industry.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Industry Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchIndustry = async (req, res) => {
  try {
    let result = await Industry.find()
     .populate("contactPerson", "name profileImage email");
    res.status(200).json({
      data: result,
      message: "Industry Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// const fetchProfileById = async (req, res) => {
//   let { industryId } = req.body;
  
//   try {
//     if (!industryId) {
//       return res.status(400).json({
//         message: "industryId is required",
//       });
//     }

//     let result = await Industry.findOne({ contactPerson: industryId });
    
//     res.status(200).json({
//       data: result,
//       message: "Industry Profile Fetched!",
//     });
    
//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// };

const updateIndustry = async (req, res) => {
  let { industryId, ...industryData } = req.body;
  try {
    let result = await Industry.findByIdAndUpdate(
      industryId,
      { $set: industryData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated Successfully!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteIndustry = async (req, res) => {
  let { industryId } = req.body;
  try {
    let result = await Industry.findByIdAndDelete({_id: industryId});
    res.status(200).json({
        data: result,
        message: "Industry Deleted!"
    })
  } catch (error) {
    res.status(500).json(error.message)
  }
};

//Assessment Controller
const createAssessment = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await Assessment.create(reqData);
    res.status(200).json({
      data: result,
      message: "Assessment Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchAssessment = async (req, res) => {
  try {
    let result = await Assessment.find();
    res.status(200).json({
      data: result,
      message: "Assessment Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateAssessment = async (req, res) => {
  try {
    const { assessmentId, ...assessmentData } = req.body;

    const result = await Assessment.findByIdAndUpdate(
      assessmentId,
      { $set: assessmentData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Assessment updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Assessment",
      error: error.message,
    });
  }
};

let deleteAssessment = async (req, res) => {
  try {
    let { assessmentId } = req.body;
    let result = await Assessment.findByIdAndDelete({ _id: assessmentId });
    res.status(200).json({
      message: "Assessment Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export { createIndustry, fetchIndustry,fetchProfileById, updateIndustry, deleteIndustry, createAssessment, fetchAssessment, updateAssessment, deleteAssessment };

//StudentController.js
import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import mongoose from "mongoose";
import { User } from "../models/UserSchema.js";
import bcrypt from "bcryptjs";
import { Counter } from "../models/CounterSchema.js";
import { Application } from "../models/ApplicationSchema.js";
import { LogbookEntry } from "../models/LogbookEntrySchema.js";

async function getNextSequence(counterName) {
  const counter = await Counter.findOneAndUpdate(
    { forCounterName: counterName },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return counter.seq;
}

function generatePasswordFromDOB(dob) {
  if (!dob || typeof dob !== "string") throw new Error("Invalid dob");
  const sep = dob.includes("-") ? "-" : dob.includes("/") ? "/" : null;
  const parts = sep ? dob.split(sep) : dob.split(/[\s,]+/);

  let day, month, year;

  if (parts[0].length === 4) {
    // YYYY-MM-DD
    year = parts[0];
    month = parts[1] || "01";
    day = parts[2] || "01";
  } else {
    // DD-MM-YYYY
    day = parts[0];
    month = parts[1] || "01";
    year = parts[2];
  }

  if (!year || !day) throw new Error("DOB must include day and year");

  const paddedDay = String(day).padStart(2, "0").slice(-2);
  const paddedYear = String(year).slice(-4);
  return `${paddedYear}${paddedDay}`; // e.g. "199305" for 05-06-1993 => "199305"
}

const createStudentWithCollege = async (req, res) => {
  try {
    const body = req.body || {};

    // accept either college or collegeId in request
    const collegeInput = body.collegeId || body.college;
    const required = [
      "name",
      "email",
      "dob",
      "program",
      "year",
      "department",
      "college",
    ];
    for (const field of required) {
      // allow either college or collegeId
      if (field === "college") {
        if (!collegeInput)
          return res
            .status(400)
            .json({ message: `college (collegeId) is required` });
        continue;
      }
      if (!body[field])
        return res.status(400).json({ message: `${field} is required` });
    }

    const collegeDoc = await College.findById(body.collegeId);
    if (!collegeDoc) {
      return res.status(404).json({ message: "College profile not found" });
    }

    // Normalize email
    const email = body.email.toLowerCase();
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(409).json({ message: "Email already exists" });

    // Generate plain password from DOB
    let plainPassword;
    try {
      plainPassword = generatePasswordFromDOB(body.dob);
    } catch (err) {
      return res
        .status(400)
        .json({ message: "Invalid dob format. Use DD-MM-YYYY or YYYY-MM-DD" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(plainPassword, salt);

    // Enrollment number
    let enrollmentNumber = body.enrollmentNumber;
    if (!enrollmentNumber) {
      const seqNum = await getNextSequence("student");
      enrollmentNumber = `STU-${String(seqNum).padStart(5, "0")}`;
    }

    // Build user payload (student login user)
    const userPayload = {
      name: body.name,
      email,
      phone: body.phone || null,
      role: "student",
      password: encryptedPassword,
      profileImage: body.profileImage || null,
      meta: body.meta
        ? typeof body.meta === "string"
          ? JSON.parse(body.meta)
          : body.meta
        : undefined,
    };

    const newUser = await User.create(userPayload);

    // helper to parse arrays passed as JSON string or arrays
    const parseMaybeArray = (v) => {
      if (!v) return [];
      if (Array.isArray(v)) return v;
      if (typeof v === "string") {
        try {
          const parsed = JSON.parse(v);
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }
      return [];
    };

    // Build student payload according to Student schema (uses collegeId)
    const dobDate = (() => {
      if (
        typeof body.dob === "string" &&
        /^\d{2}-\d{2}-\d{4}$/.test(body.dob)
      ) {
        const [d, m, y] = body.dob.split("-");
        return new Date(`${y}-${m}-${d}T00:00:00Z`);
      }
      return body.dob ? new Date(body.dob) : undefined;
    })();

    const studentPayload = {
      user: newUser._id,
      enrollmentNumber,
      program: body.program,
      year: Number(body.year),
      department: body.department,
      dob: dobDate,
      gender: body.gender || undefined,
      address: body.address || undefined,
      resumeFileId: body.resumeFileId || undefined,
      documents: parseMaybeArray(body.documents),
      creditsEarned: parseMaybeArray(body.creditsEarned),
      skills: parseMaybeArray(body.skills),
      collegeId: collegeDoc._id,
    };

    const newStudent = await Student.create(studentPayload);

    // remove password before returning user
    const userToReturn = newUser.toObject ? newUser.toObject() : newUser;
    if (userToReturn.password) delete userToReturn.password;

    return res.status(201).json({
      message: "Student created and linked to college successfully.",
      user: userToReturn,
      student: newStudent,
      password: plainPassword, // one-time plain password
    });
  } catch (err) {
    console.error("createStudentWithCollege error:", err);
    if (err && err.code === 11000) {
      // duplicate key error
      const dupField = Object.keys(err.keyValue || {}).join(", ");
      return res
        .status(409)
        .json({ message: `Duplicate key error: ${dupField}` });
    }
    if (err && err.name === "ValidationError") {
      return res.status(400).json({ message: err.message, errors: err.errors });
    }
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

// --- fetchStudent: populate user + collegeId for convenience ---
// const fetchStudent = async (req, res) => {
//   try {
//     const collegeId = req.user?._id;
//     if (!collegeId) {
//       return res.status(400).json({ message: "collegeId is required" });
//     }

//     let result = await Student.find({ collegeId })
//       .populate("user", "name email phone")
//       .populate("collegeId", "name email"); // adjust fields per your College schema
//     res.status(200).json({
//       data: result,
//       message: "Student Details Fetched!",
//     });
//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// };

const fetchStudent = async (req, res) => {
  const { collegeId } = req.body;

  try {
    if (!collegeId) {
      return res.status(400).json({ message: "collegeId is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return res.status(400).json({ message: "Invalid collegeId" });
    }

    const result = await Student.find({ collegeId })
      .populate("user", "name email phone")
      .populate("collegeId", "name email");

    res.status(200).json({
      data: result,
      message: "Students fetched by collegeId",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const fetchStudentsForFaculty = async (req, res) => {
  const { facultyId } = req.body;

  if (!facultyId) {
    return res.status(400).json({ message: "facultyId is required" });
  }

  //  Find college using facultyContacts
  const college = await College.findOne({
    facultyContacts: facultyId,
  });

  if (!college) {
    return res.status(404).json({
      message: "Faculty not linked to any college",
    });
  }

  // Fetch students of THAT college
  const students = await Student.find({
    collegeId: college._id,
  })
    .populate("user", "name email phone profileImage")
    .select("user enrollmentNumber dob gender year program skills department address");

  res.status(200).json({
    data: students,
    collegeId: college._id,
  });
};

const updateStudent = async (req, res) => {
  let { studentId, ...studentData } = req.body;
  try {
    let result = await Student.findByIdAndUpdate(
      studentId,
      { $set: studentData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteStudent = async (req, res) => {
  let { studentId } = req.body;
  try {
    let result = await Student.findByIdAndDelete(studentId);
    res.status(200).json({
      data: result,
      message: "Student Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const uploadStudentDocumentsController = async (req, res) => {
  try {
    const { studentId, enrollmentNumber } = req.body;

    // build stored paths
    const documentPaths = req.files.map(
      (file) => `Uploadimages/students/${enrollmentNumber}/${file.filename}`
    );

    const student = await Student.findByIdAndUpdate(
      studentId,
      {
        $push: {
          documents: { $each: documentPaths },
        },
      },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Documents uploaded successfully",
      documents: student.documents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Application Controller (unchanged) ---
const createApplication = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Application.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Application Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchApplication = async (req, res) => {
  try {
    let result = await Application.find();
    res.status(200).json({
      data: result,
      message: "Application Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateApplication = async (req, res) => {
  let { applicationId, ...applicationData } = req.body;
  try {
    let result = await Application.findByIdAndUpdate(
      applicationId,
      { $set: applicationData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteApplication = async (req, res) => {
  let { applicationId } = req.body;
  try {
    let result = await Application.findByIdAndDelete({ _id: applicationId });
    res.status(200).json({
      data: result,
      message: "Application Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// --- LogbookEntry Controller (unchanged) ---
const createLogbookEntry = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await LogbookEntry.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Logbook Entry Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchLogbookEntry = async (req, res) => {
  try {
    let result = await LogbookEntry.find();
    res.status(200).json({
      data: result,
      message: "Logbook Entry Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateLogbookEntry = async (req, res) => {
  let { logbookEntryId, ...logbookEntryData } = req.body;
  try {
    let result = await LogbookEntry.findByIdAndUpdate(
      logbookEntryId,
      { $set: logbookEntryData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteLogbookEntry = async (req, res) => {
  let { logbookEntryId } = req.body;
  try {
    let result = await LogbookEntry.findByIdAndDelete({ _id: logbookEntryId });
    res.status(200).json({
      data: result,
      message: "LogbookEntry Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

export {
  createStudentWithCollege,
  fetchStudent,
  fetchStudentsForFaculty,
  updateStudent,
  deleteStudent,
  createApplication,
  fetchApplication,
  updateApplication,
  deleteApplication,
  createLogbookEntry,
  fetchLogbookEntry,
  updateLogbookEntry,
  deleteLogbookEntry,
  uploadStudentDocumentsController,
};

//MouController.js
import { MOUs } from "../models/MousSchema.js";

const createMou = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await MOUs.create(reqdata);
    res.status(200).json({
      data: result,
      message: "MOUs Created Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchMou = async (req, res) => {
  try {
    let result = await MOUs.find()
      .populate(
        "collegeId",
        "name contactEmail contactPhone code address district state"
      )
      .populate("companyId", "name contactEmail website")
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateMou = async (req, res) => {
  try {
    const { mousId, ...mousData } = req.body;

    const result = await MOUs.findByIdAndUpdate(
      mousId,
      { $set: mousData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Mous updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Mous",
      error: error.message,
    });
  }
};

let deleteMou = async (req, res) => {
  try {
    let { mousId } = req.body;
    let result = await MOUs.findByIdAndDelete({
      _id: mousId,
    });
    res.status(200).json({
      message: "MOUs Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

let fetchMOUsByCompany = async (req, res) => {
  let { companyId } = req.body;
  try {
    if (!companyId) {
      return res.status(400).json({ message: "companyId is required" });
    }

    const result = await MOUs.find({ companyId })
      .populate(
        "collegeId",
        "name contactEmail contactPhone address district state"
      )
      .populate("companyId", "name contactEmail website address tags" )
      .populate("uploadedBy", "name email")
      .sort({ approachDate: -1 });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// fetch MOUs by college
const fetchMouByCollege = async (req, res) => {
  try {
    const { collegeId } = req.body;

    if (!collegeId) {
      return res.status(400).json({ message: "collegeId is required" });
    }

    const mous = await MOUs.find({ collegeId })
      .populate("companyId")
      .populate(
        "collegeId",
        "name contactEmail contactPhone address district state"
      )
      .sort({ approachDate: -1 });

    res.status(200).json(mous);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMouStatus = async (req, res) => {
  try {
    const { mouId, status } = req.body;

    if (!mouId || !status) {
      return res.status(400).json({
        message: "mouId and status are required",
      });
    }

    const updateData = { status };

    if (status === "Accepted") {
      updateData.signedAt = new Date();
    }

    const result = await MOUs.findByIdAndUpdate(mouId, updateData, {
      new: true,
    })
      .populate("collegeId")
      .populate("companyId")
      .populate("uploadedBy", "name email");

    res.status(200).json({
      message: "MoU status updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update MoU status",
      error: error.message,
    });
  }
};

const uploadMouDocs = async (req, res) => {
  try {
    const { mouId } = req.body;

    // ALWAYS treat docNames as array
    const docNames = Array.isArray(req.body.docNames)
      ? req.body.docNames
      : [req.body.docNames];

    if (!mouId || !req.files?.length) {
      return res.status(400).json({ message: "Invalid data" });
    }

    const docs = req.files.map((file, index) => ({
      uploadedDocs: file.filename,
      docName: docNames[index], //  ONLY input value
      docURL: `/Uploadimages/MOUs/${file.filename}`,
    }));

    const result = await MOUs.findByIdAndUpdate(
      mouId,
      { $push: { mouDocs: { $each: docs } } },
      { new: true }
    );

    res.status(200).json({
      message: "Documents uploaded successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  createMou,
  fetchMou,
  deleteMou,
  updateMou,
  updateMouStatus,
  fetchMOUsByCompany,
  uploadMouDocs,
  fetchMouByCollege,
};

//NotificationController.js
import { Notification } from "../models/NotificationSchema.js";

const createNotification = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Notification.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Notification Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchNotification = async (req, res) => {
  try {
    let result = await Notification.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateNotification = async (req, res) => {
  try {
    const { notificationId, ...notificationData } = req.body;

    const result = await Notification.findByIdAndUpdate(
      notificationId,
      { $set: notificationData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Notification updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Notification",
      error: error.message,
    });
  }
};

let deleteNotification = async (req, res) => {
  try {
    let { notificationId } = req.body;
    let result = await Notification.findByIdAndDelete({
      _id: notificationId,
    });
    res.status(200).json({
      message: "Notifications Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export {createNotification, fetchNotification, updateNotification,deleteNotification}