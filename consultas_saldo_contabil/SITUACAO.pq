let
    Fonte = Table.FromRows(Json.Document(Binary.Decompress(Binary.FromText("i45WCnD1c3H1C3FVitWJVnJy9IxwdPFXio0FAA==", BinaryEncoding.Base64), Compression.Deflate)), let _t = ((type nullable text) meta [Serialized.Text = true]) in type table [situacao = _t]),
    #"Tipo Alterado" = Table.TransformColumnTypes(Fonte,{{"situacao", type text}})
in
    #"Tipo Alterado"
