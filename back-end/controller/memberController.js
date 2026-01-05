const User = require("../models/User");
const Member = require("../models/Member");
const mongoose = require("mongoose");

const memberController = {
  initializeFirstMember: async (req, res) => {
    try {
      const userId = req.params.id;
      const { name, gender, img, birth, phone, des } = req.body;

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found." });
      }

      const members = await Member.find({ user: userId });
      if (members.length > 0) {
        return res.status(409).json({ message: "User already has members." });
      }

      const firstMember = new Member({
        name: name || user.username,
        gender,
        img,
        birth,
        phone,
        des,
        user: userId,
      });

      const savedMember = await firstMember.save();

      user.members.push(savedMember._id);
      await user.save();

      res.status(201).json(savedMember);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Function to add a member
  addMember: async (req, res) => {
    try {
      const userId = req.params.id;
      const parentId =
        req.params.memberId &&
        mongoose.Types.ObjectId.isValid(req.params.memberId)
          ? req.params.memberId
          : null;
      const { name, gender, img, birth, phone, des } = req.body;

      if (!name || !gender) {
        return res
          .status(400)
          .json({ message: "Name and gender are required." });
      }

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found." });
      }

      const newMember = new Member({
        name,
        gender,
        img,
        birth,
        phone,
        des,
        parentId: parentId || null,
        user: userId,
      });

      const savedMember = await newMember.save();

      user.members.push(savedMember._id);
      await user.save();

      res.status(201).json(savedMember);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Function to delete a member
  deleteMember: async (req, res) => {
    try {
      const { id, memberId } = req.params;

      // Delete member
      const deletedMember = await Member.findByIdAndDelete(memberId);
      if (!deletedMember) {
        return res.status(404).json({ message: "Member not found." });
      }

      // Delete all children of the member
      await Member.deleteMany({ parentId: memberId });

      // Remove member from user's list
      await User.findByIdAndUpdate(id, {
        $pull: { members: memberId },
      });

      res
        .status(200)
        .json({ message: "Parent and its children deleted successfully." });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Function to update a member's information
  updateMember: async (req, res) => {
    try {
      const { memberId } = req.params;
      const { name, gender, img, birth, phone, des } = req.body;

      const updatedMember = await Member.findByIdAndUpdate(
        memberId,
        { name, gender, img, birth, phone, des },
        { new: true, runValidators: true }
      );

      if (!updatedMember) {
        return res.status(404).json({ message: "Member not found." });
      }

      res.status(200).json(updatedMember);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Function to get all members of a user
  getAllMembers: async (req, res) => {
    try {
      const userId = req.params.id;
      const user = await User.findById(userId).populate("members");

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const membersTree = user.members;
      console.log(membersTree);
      res.status(200).json(membersTree);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Function to get relationship between two people
  getRelationship: async (req, res) => {
    try {
      const { userId, memberId_1, memberId_2 } = req.params; // Thêm userId từ request

      const personA = await Member.findOne({
        _id: new mongoose.Types.ObjectId(memberId_1),
        user: new mongoose.Types.ObjectId(userId), // Đổi từ userId sang user
      });

      const personB = await Member.findOne({
        _id: new mongoose.Types.ObjectId(memberId_2),
        user: new mongoose.Types.ObjectId(userId), // Đổi từ userId sang user
      });

      if (!personA || !personB) {
        return res.status(404).json("person not found");
      }

      const user = await User.findById(userId).populate("members");

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const member = user.members;

      // Gọi logic xác định quan hệ
      const relationship = memberController.getRelationshipLogic(
        personA,
        personB,
        member
      );

      res.status(200).json({ relationship });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getRelationshipLogic: (personA, personB, members) => {
    const tiers = {};
    const calculateTier = (member) => {
      // Nếu thành viên không có `parentId`, mặc định ở tầng 1
      if (!member.parentId) {
        tiers[member._id] = 1;
        return 1;
      }

      // Nếu tầng đã được tính toán, trả về giá trị đã lưu
      if (tiers[member._id]) {
        return tiers[member._id];
      }

      // Tìm cha/mẹ trong danh sách members
      const parent = members.find(
        (m) => String(m._id) === String(member.parentId)
      );

      // Nếu không tìm thấy cha/mẹ, mặc định tầng là 1 (xử lý trường hợp dữ liệu không đầy đủ)
      if (!parent) {
        tiers[member._id] = 1;
        return 1;
      }

      // Đệ quy để tính tầng của cha/mẹ và cộng thêm 1
      const tier = calculateTier(parent) + 1;

      // Lưu kết quả để tránh tính toán lại
      tiers[member._id] = tier;

      return tier;
    };
    console.log("memberday", members);

    members.forEach((member) => {
      tiers[member._id] = calculateTier(member);
    });

    // Lấy tầng của personA và personB
    const tierA = tiers[personA._id];
    const tierB = tiers[personB._id];
    console.log("tierA", tierA, personA.name);
    console.log("tierB", tierB, personB.name);

    // Kiểm tra tầng và quan hệ
    if (tierA === tierB) {
      if (personA.parentId === personB.parentId) {
        return "Siblings (Anh Em Ruột)";
      } else {
        // Tìm thông tin cha/mẹ của personA và personB
        const parentA = members.find(
          (m) => String(m._id) === String(personA.parentId)
        );
        const parentB = members.find(
          (m) => String(m._id) === String(personB.parentId)
        );

        if (parentA && parentB) {
          return parentA.birthDate < parentB.birthDate ? "Anh/Chị Họ" : "Em Họ";
        } else {
          // Trường hợp không tìm được thông tin cha/mẹ
          return "Anh/Chị/Em Họ (Không xác định)";
        }
      }
    } else if (Math.abs(tierA - tierB) === 1) {
      // Hơn kém 1 tầng
      if (String(personA.parentId) === String(personB._id)) {
        return "Bố/Mẹ - Con";
      } else if (String(personB.parentId) === String(personA._id)) {
        return "Con - Bố/Mẹ";
      }
      return tierA > tierB ? "Cô/Chú/Bác" : "Cháu";
    } else if (Math.abs(tierA - tierB) === 2) {
      // Hơn kém 2 tầng
      const parentOfA = members.find(
        (m) => String(m._id) === String(personA.parentId)
      );
      if (parentOfA && String(parentOfA.parentId) === String(personB._id)) {
        return "Ông/Bà - Cháu";
      }
      return tierA > tierB ? "Ông/Ông Bác/Ông Chú" : "Cháu";
    }

    return "Unknown Relationship";
  },
};

module.exports = memberController;
