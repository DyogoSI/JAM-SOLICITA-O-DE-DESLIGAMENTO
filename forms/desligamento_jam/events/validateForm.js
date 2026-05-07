function validateForm(form) {
    var atividade = parseInt(getValue("WKNumState"));
    var msg = "";

    // =========================================================
    // INÍCIO (0 ou 3) E CORREÇÃO (6)
    // =========================================================
    if (atividade == 0 || atividade == 3 || atividade == 6) { 
        if (form.getValue("nomeColaborador") == null || form.getValue("nomeColaborador") == "") { msg += "- Nome do Colaborador;\n"; }
        if (form.getValue("matricula") == null || form.getValue("matricula") == "") { msg += "- Matrícula;\n"; }
        if (form.getValue("cargo") == null || form.getValue("cargo") == "") { msg += "- Cargo;\n"; }
        if (form.getValue("dptoObraColab") == null || form.getValue("dptoObraColab") == "") { msg += "- Dpto/Obra do Colaborador;\n"; }
        if (form.getValue("dataAdmissao") == null || form.getValue("dataAdmissao") == "") { msg += "- Data da Admissão;\n"; }
        if (form.getValue("dataDesligamento") == null || form.getValue("dataDesligamento") == "") { msg += "- Data de Desligamento;\n"; }
        if (form.getValue("tipoDesligamento") == null || form.getValue("tipoDesligamento") == "") { msg += "- Tipo de Desligamento;\n"; }
    }

    // =========================================================
    // RESPOSTA RH (Atividade 4)
    // =========================================================
    if (atividade == 4) { 
        var decisao = form.getValue("cpDecisaoRH");
        var parecerRH = form.getValue("cpParecercol2");
        
        if (decisao == null || decisao == "") { 
            msg += "- Decisão (Enviar solução ou Devolver);\n"; 
        } else {
            // ALTERAÇÃO: Se houver qualquer decisão (Correto ou Incorreto), exige o preenchimento do parecer
            if (parecerRH == null || parecerRH == "" || String(parecerRH).trim() == "") { 
                msg += "- É obrigatório preencher o Parecer do RH / Justificativa.\n"; 
            }
        }
    }

    // =========================================================
    // AÇÃO DO SOLICITANTE / REABERTURA (Atividade 11)
    // =========================================================
    if (atividade == 11) {
        var acao = form.getValue("cpReaberturaChamado");
        var parecer = form.getValue("cpParecerReabertura");
        
        if (acao == null || acao == "") { 
            msg += "- Ação do Solicitante (Finalizar, Reencaminhar ou Cancelar);\n"; 
        }
        
        // Exige o parecer apenas se a ação for 1 (Reencaminhar para o RH)
        if (acao == "1") {
            if (parecer == null || parecer == "" || String(parecer).trim() == "") {
                msg += "- É obrigatório preencher a 'Resposta / Parecer' para justificar o reencaminhamento ao RH.\n";
            }
        }
    }

    if (msg != "") {
        throw "Por favor, preencha os seguintes campos obrigatórios:\n\n" + msg;
    }
}