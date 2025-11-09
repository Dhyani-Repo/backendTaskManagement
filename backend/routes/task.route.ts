import { Router } from "express";
import { TaskController } from "../controller/task.controller.ts";
import { PayloadValidator } from "../utils/paloadValidator.ts";
import { TaskCreateSchema, TaskUpdateSchema } from "../utils/payloadSchema/Task.ts";

const   router = Router();
const taskController = new TaskController()
router.get("/:id", taskController.getTaskById);
router.get("/userId/:id", taskController.getTaskByUserId);
router.get("/managerId/:id",taskController.getTaskByManagerId)
router.delete("/:id", taskController.deleteTask);
router.delete("/:id", taskController.deleteAllTaskByUserId);
router.patch("/:id",PayloadValidator(TaskUpdateSchema),taskController.updateTask)
router.post("/:id",PayloadValidator(TaskCreateSchema),taskController.createTask)

export default router;
