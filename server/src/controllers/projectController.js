import Project from "../models/project.js";

export const createProject = async (req, res) => {
  try {
    const project = await Project.create({
      title: req.body.title,
      createdBy: req.user.id
    });
    res.json(project);
  } catch (err) {
    res.status(500).json({ msg: "Unable to create project", error: err.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ msg: "Unable to fetch projects", error: err.message });
  }
};
