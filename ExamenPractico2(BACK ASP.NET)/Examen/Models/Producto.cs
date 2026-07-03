using System;
using System.Collections.Generic;

namespace RepasoExamen.Models;

public partial class Producto
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public string? Descripcion { get; set; }

    public decimal Precio { get; set; }

    public string Categoria { get; set; } = null!;

    public string? ImagenUrl { get; set; }
}
