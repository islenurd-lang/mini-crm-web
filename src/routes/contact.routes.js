const express = require("express");
const prisma = require("../lib/prisma");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const search = req.query.search || "";

    const contacts = await prisma.contact.findMany({
      where: search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { company: { contains: search, mode: "insensitive" } }
            ]
          }
        : {},
      orderBy: {
        createdAt: "desc"
      }
    });

    res.json({
      data: contacts
    });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, company, notes } = req.body;

    if (!name || name.trim().length < 2) {
      return res.status(400).json({
        error: "El nombre es obligatorio y debe tener al menos 2 caracteres"
      });
    }

    const contact = await prisma.contact.create({
      data: {
        name: name.trim(),
        email: email || null,
        phone: phone || null,
        company: company || null,
        notes: notes || null
      }
    });

    res.status(201).json({
      data: contact
    });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company, notes } = req.body;

    const contact = await prisma.contact.update({
      where: { id },
      data: {
        name,
        email,
        phone,
        company,
        notes
      }
    });

    res.json({
      data: contact
    });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.contact.delete({
      where: { id }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
