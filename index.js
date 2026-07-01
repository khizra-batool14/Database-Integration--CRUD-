const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.json({
        message: "Project 2 Backend Server is Running..."
    });
});

// CREATE USER
app.post("/users", async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await prisma.user.create({
            data: {
                name,
                email
            }
        });

        res.status(201).json(user);

    } catch (error) {
        console.log(error);
        if (error.code === "P2002") {
            return res.status(400).json({
                message: "Email already exists."
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});
// GET ALL USERS
app.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// UPDATE USER
app.put("/users/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name, email } = req.body;

        const updatedUser = await prisma.user.update({
            where: {
                id: id
            },
            data: {
                name,
                email
            }
        });

        res.json(updatedUser);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// DELETE USER
app.delete("/users/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await prisma.user.delete({
            where: {
                id: id
            }
        });

        res.json({
            message: "User deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});