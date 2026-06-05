function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.code === "P2002") {
    return res.status(409).json({
      error: "Ya existe un contacto con ese email"
    });
  }

  if (error.code === "P2025") {
    return res.status(404).json({
      error: "Registro no encontrado"
    });
  }

  return res.status(500).json({
    error: "Error interno del servidor"
  });
}

module.exports = errorHandler;
