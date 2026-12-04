let
    Fonte = Oracle.Database("10.100.1.19:1521/orcl", [HierarchicalNavigation=true, Query="SELECT * FROM VW_SALDO_CONTABIL_RECB_CAR_YSC"]),
    #"Tipo Alterado" = Table.TransformColumnTypes(Fonte,{{"VLRDESDOB", Currency.Type}})
in
    #"Tipo Alterado"
