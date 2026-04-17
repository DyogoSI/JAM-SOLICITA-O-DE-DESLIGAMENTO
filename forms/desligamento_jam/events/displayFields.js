function displayFields(form, customHTML) {
    form.setShowDisabledFields(true);
    form.setHidePrintLink(true);

    var atividade = parseInt(getValue("WKNumState"));
    var utilizador = getValue("WKUser");
    var numProcesso = getValue("WKNumProces");

    // 1. Número da Solicitação
    if (numProcesso != null && numProcesso > 0) {
        form.setValue("nSolicitacao", numProcesso);
    }

    // =========================================================
    // INÍCIO (0 ou 3)
    // =========================================================
    if (atividade == 0 || atividade == 3) {
        var sdf = new java.text.SimpleDateFormat("dd/MM/yyyy");
        form.setValue("dataAbertura", sdf.format(new java.util.Date()));

        var filter = new java.util.HashMap();
        filter.put("colleaguePK.colleagueId", utilizador);
        var colleague = getDatasetValues("colleague", filter);
        
        if (colleague.size() > 0) {
            form.setValue("solicitante", colleague.get(0).get("colleagueName"));
        }

        // Oculta os painéis de RH, Reabertura do Solicitante e APENAS o Check List.
        // O painel 'divProventos' foi removido desta lista para voltar a ser exibido.
        customHTML.append("<script>$(function() { ");
        customHTML.append("  $('#divAnalise').hide(); ");
        customHTML.append("  $('#divReabertura').hide(); ");
        customHTML.append("  $('#divCheckList').hide(); ");
        customHTML.append("});</script>");
    }

    // =========================================================
    // RESPOSTA RH (Atividade 4)
    // =========================================================
    if (atividade == 4) {
        var filter = new java.util.HashMap();
        filter.put("colleaguePK.colleagueId", utilizador);
        var colleague = getDatasetValues("colleague", filter);
        if (colleague.size() > 0) {
            form.setValue("cpRespGestor2", colleague.get(0).get("colleagueName"));
        }

        // Oculta o painel de ação do solicitante
        customHTML.append("<script>$(function() { $('#divReabertura').hide(); });</script>");
    }

    // =========================================================
    // CORREÇÃO DA SOLICITAÇÃO (Atividade 6) - Devolvido pelo RH
    // =========================================================
    if (atividade == 6) {
        customHTML.append("<script>$(function() { ");
        // Bloqueia os campos do RH para leitura e esconde a Reabertura
        customHTML.append("  $('#cpDecisaoRH').css('pointer-events', 'none').attr('readonly', true); ");
        customHTML.append("  $('#cpParecercol2').attr('readonly', true); ");
        customHTML.append("  $('#divReabertura').hide(); ");
        customHTML.append("});</script>");
    }

    // =========================================================
    // RESPOSTA SOLICITAÇÃO / AÇÃO FINAL (Atividade 11)
    // =========================================================
    if (atividade == 11) {
        customHTML.append("<script>$(function() { ");
        // Bloqueia os campos do RH para leitura e mostra o painel para o Solicitante decidir
        customHTML.append("  $('#cpDecisaoRH').css('pointer-events', 'none').attr('readonly', true); ");
        customHTML.append("  $('#cpParecercol2').attr('readonly', true); ");
        customHTML.append("});</script>");
    }
}