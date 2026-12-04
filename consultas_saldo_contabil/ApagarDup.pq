let
    Fonte = Oracle.Database("10.100.1.19:1521/orcl", [HierarchicalNavigation=true, Query="SELECT * FROM VW_SALDO_CONTABIL_APAGAR_YSC"]),
    #"Coluna Condicional Adicionada" = Table.AddColumn(Fonte, "Personalizar", each if [DHBAIXA] > #datetime(2001, 1, 21, 0, 0, 0) then "S" else "N"),
    #"Colunas Removidas" = Table.RemoveColumns(#"Coluna Condicional Adicionada",{"Personalizar"}),
    #"Linhas Filtradas" = Table.SelectRows(#"Colunas Removidas", each true)
in
    #"Linhas Filtradas"
