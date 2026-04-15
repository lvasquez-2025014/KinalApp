package com.ludwingvasquez.kinalapp.controller;

import com.ludwingvasquez.kinalapp.entity.Usuario;
import com.ludwingvasquez.kinalapp.service.IUsuarioService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
public class LoginController {

    private final IUsuarioService usuarioService;

    public LoginController(IUsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping("/")
    public String raiz() {
        return "redirect:/login";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @PostMapping("/login")
    public String loginSubmit(@RequestParam String username, 
                              @RequestParam String password, 
                              Model model) {
        Optional<Usuario> usuarioOpt = usuarioService.buscarPorUsername(username);
        
        if (usuarioOpt.isPresent() && usuarioOpt.get().getPassword().equals(password)) {
            return "redirect:/inicio";
        } else {
            model.addAttribute("error", "Usuario o contraseña incorrectos");
            return "login";
        }
    }

    @GetMapping("/registro")
    public String mostrarRegistro() {
        return "registro";
    }

    @PostMapping("/registro")
    public String registrar(@RequestParam String username,
                           @RequestParam String password,
                           @RequestParam String email,
                           Model model) {
        
        // Verifica si el usuario ya existe
        Optional<Usuario> existente = usuarioService.buscarPorUsername(username);
        if (existente.isPresent()) {
            model.addAttribute("error", "El usuario ya existe en la base de datos");
            return "registro";
        }
        
        // Validaciones
        if (password.length() < 3) {
            model.addAttribute("error", "La contraseña debe tener al menos 3 caracteres");
            return "registro";
        }
        
        if (!email.contains("@") || !email.contains(".")) {
            model.addAttribute("error", "El email debe ser válido (contener @ y .)");
            return "registro";
        }
        
        // Guardar en base de datos
        try {
            Usuario nuevoUsuario = new Usuario();
            nuevoUsuario.setUsername(username);
            nuevoUsuario.setPassword(password);
            nuevoUsuario.setEmail(email);
            nuevoUsuario.setRol("USER");
            nuevoUsuario.setEstado(1L);
            usuarioService.guardar(nuevoUsuario);
            
            model.addAttribute("mensaje", "¡Usuario registrado exitosamente! Ya puedes iniciar sesión");
            return "login";
        } catch (Exception e) {
            model.addAttribute("error", "Error al guardar: " + e.getMessage());
            return "registro";
        }   
    }
}
