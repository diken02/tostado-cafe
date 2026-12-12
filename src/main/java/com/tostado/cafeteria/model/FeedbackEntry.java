package com.tostado.cafeteria.model;

import java.sql.Timestamp;

public record FeedbackEntry(String nombre, String mensaje, Timestamp creado) {
}
