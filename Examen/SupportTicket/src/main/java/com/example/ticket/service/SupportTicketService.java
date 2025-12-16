package com.example.ticket.service;

import com.example.ticket.dto.SupportTicketRequest;
import com.example.ticket.dto.SupportTicketResponse;
import com.example.ticket.exception.DuplicateTicketNumberException;
import com.example.ticket.exception.TicketNotFoundException;
import com.example.ticket.entities.Currency;
import com.example.ticket.entities.SupportTicket;
import com.example.ticket.entities.TicketStatus;
import com.example.ticket.repository.SupportTicketRepository;
import com.example.ticket.specification.SupportTicketSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class SupportTicketService {

    private final SupportTicketRepository repository;

    // Explicit constructor to initialize repository (avoid Lombok dependency)
    public SupportTicketService(SupportTicketRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public SupportTicketResponse createTicket(SupportTicketRequest request) {
        // Validar que el número de ticket no exista
        if (repository.existsByTicketNumber(request.getTicketNumber())) {
            throw new DuplicateTicketNumberException(
                    "Ticket number " + request.getTicketNumber() + " already exists"
            );
        }

        SupportTicket ticket = new SupportTicket();
        ticket.setTicketNumber(request.getTicketNumber());
        ticket.setRequesterName(request.getRequesterName());
        ticket.setStatus(request.getStatus());
        ticket.setPriority(request.getPriority());
        ticket.setCategory(request.getCategory());
        ticket.setEstimatedCost(request.getEstimatedCost());
        ticket.setCurrency(request.getCurrency());
        ticket.setDueDate(request.getDueDate());
        // createdAt se genera automáticamente con @CreationTimestamp

        SupportTicket savedTicket = repository.save(ticket);
        return mapToResponse(savedTicket);
    }

    @Transactional(readOnly = true)
    public Page<SupportTicketResponse> getTicketsWithFilters(
            String q,
            TicketStatus status,
            Currency currency,
            BigDecimal minCost,
            BigDecimal maxCost,
            LocalDateTime from,
            LocalDateTime to,
            Pageable pageable) {

        Specification<SupportTicket> spec = SupportTicketSpecification.withFilters(
                q, status, currency, minCost, maxCost, from, to
        );

        return repository.findAll(spec, pageable)
                .map(this::mapToResponse);
    }

    @Transactional(readOnly = true)
    public SupportTicketResponse getTicketById(Long id) {
        SupportTicket ticket = repository.findById(id)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with id: " + id));
        return mapToResponse(ticket);
    }

    @Transactional
    public SupportTicketResponse updateTicket(Long id, SupportTicketRequest request) {
        SupportTicket ticket = repository.findById(id)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with id: " + id));

        // Validar que el número de ticket no exista en otro ticket
        if (!ticket.getTicketNumber().equals(request.getTicketNumber()) &&
                repository.existsByTicketNumber(request.getTicketNumber())) {
            throw new DuplicateTicketNumberException(
                    "Ticket number " + request.getTicketNumber() + " already exists"
            );
        }

        ticket.setTicketNumber(request.getTicketNumber());
        ticket.setRequesterName(request.getRequesterName());
        ticket.setStatus(request.getStatus());
        ticket.setPriority(request.getPriority());
        ticket.setCategory(request.getCategory());
        ticket.setEstimatedCost(request.getEstimatedCost());
        ticket.setCurrency(request.getCurrency());
        ticket.setDueDate(request.getDueDate());

        SupportTicket updatedTicket = repository.save(ticket);
        return mapToResponse(updatedTicket);
    }

    @Transactional
    public void deleteTicket(Long id) {
        if (!repository.existsById(id)) {
            throw new TicketNotFoundException("Ticket not found with id: " + id);
        }
        repository.deleteById(id);
    }

    private SupportTicketResponse mapToResponse(SupportTicket ticket) {
        SupportTicketResponse response = new SupportTicketResponse();
        response.setId(ticket.getId());
        response.setTicketNumber(ticket.getTicketNumber());
        response.setRequesterName(ticket.getRequesterName());
        response.setStatus(ticket.getStatus());
        response.setPriority(ticket.getPriority());
        response.setCategory(ticket.getCategory());
        response.setEstimatedCost(ticket.getEstimatedCost());
        response.setCurrency(ticket.getCurrency());
        response.setCreatedAt(ticket.getCreatedAt());
        response.setDueDate(ticket.getDueDate());
        return response;
    }
}
