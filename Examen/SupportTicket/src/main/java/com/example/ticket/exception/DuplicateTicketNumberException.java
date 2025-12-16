package com.example.ticket.exception;

public class DuplicateTicketNumberException extends RuntimeException {
    public DuplicateTicketNumberException(String message) {
        super(message);
    }
}
