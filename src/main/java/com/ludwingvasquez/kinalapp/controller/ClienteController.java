package com.ludwingvasquez.kinalapp.controller;

import com.ludwingvasquez.kinalapp.entity.Cliente;
import com.ludwingvasquez.kinalapp.service.IClienteService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/clientes")
public class ClienteController {

    private final IClienteService clienteService;

    public ClienteController(IClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        List<Cliente> clientes = clienteService.listarTodos();
        model.addAttribute("clientes", clientes);
        model.addAttribute("totalClientes", clientes.size());
        return "clientes/dashboard";
    }

    @GetMapping
    public String listar(Model model) {
        List<Cliente> clientes = clienteService.listarTodos();
        model.addAttribute("clientes", clientes);
        return "clientes/lista";
    }

    @GetMapping("/nuevo")
    public String nuevo(Model model) {
        model.addAttribute("cliente", new Cliente());
        model.addAttribute("editar", false);
        return "clientes/formulario";
    }

    @GetMapping("/{dpi}")
    public String buscarPorDPI(@PathVariable String dpi, Model model) {
        Cliente cliente = clienteService.buscarPorDPI(dpi).orElse(null);
        model.addAttribute("cliente", cliente);
        return "clientes/detalle";
    }

    @PostMapping
    public String guardar(@ModelAttribute Cliente cliente) {
        try {
            clienteService.guardar(cliente);
            return "redirect:/clientes";
        } catch (IllegalArgumentException e) {
            return "redirect:/clientes/nuevo?error=" + e.getMessage();
        }
    }

    @GetMapping("/editar/{dpi}")
    public String editar(@PathVariable String dpi, Model model) {
        Cliente cliente = clienteService.buscarPorDPI(dpi).orElse(null);
        model.addAttribute("cliente", cliente);
        model.addAttribute("editar", true);
        return "clientes/formulario";
    }

    @PostMapping("/actualizar/{dpi}")
    public String actualizar(@PathVariable String dpi, @ModelAttribute Cliente cliente) {
        try {
            if (!clienteService.existePorDPI(dpi)) {
                return "redirect:/clientes?error=No encontrado";
            }
            clienteService.actualizar(dpi, cliente);
            return "redirect:/clientes";
        } catch (IllegalArgumentException e) {
            return "redirect:/clientes/editar/" + dpi + "?error=" + e.getMessage();
        } catch (RuntimeException e) {
            return "redirect:/clientes?error=" + e.getMessage();
        }
    }

    @GetMapping("/eliminar/{dpi}")
    public String eliminar(@PathVariable String dpi) {
        try {
            if (!clienteService.existePorDPI(dpi)) {
                return "redirect:/clientes?error=No encontrado";
            }
            clienteService.eliminar(dpi);
            return "redirect:/clientes";
        } catch (RuntimeException e) {
            return "redirect:/clientes?error=" + e.getMessage();
        }
    }

    @GetMapping("/activos")
    public String listarActivos(Model model) {
        List<Cliente> activos = clienteService.listarPorEstado(1);
        model.addAttribute("clientes", activos);
        model.addAttribute("filtro", "Activos");
        return "clientes/lista";
    }

    @GetMapping("/inactivos")
    public String listarInactivos(Model model) {
        List<Cliente> inactivos = clienteService.listarPorEstado(0);
        model.addAttribute("clientes", inactivos);
        model.addAttribute("filtro", "Inactivos");
        return "clientes/lista";
    }
}