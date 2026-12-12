package com.tostado.cafeteria.model;

import java.math.BigDecimal;

public record Product(long id, String nombre, String descripcion, BigDecimal precio,
                      String categoria, String imagen) {
}
