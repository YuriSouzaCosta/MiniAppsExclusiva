import sys
import json
import re
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent / '.tmp-pbixray'))
from pbixray import PBIXRay

source = Path(r'C:\AAA-WORK\AAA-RELATORIOS\BI\12 - SALDO CONTABIL.pbix')
out = Path(__file__).parent / 'consultas_saldo_contabil'
out.mkdir(exist_ok=True)
model = PBIXRay(str(source))
queries = model.power_query
queries.to_json(out / 'consultas.json', orient='records', force_ascii=False, indent=2)
sql_parts = []
m_parts = []
for row in queries.to_dict('records'):
    name, expression = row['TableName'], row['Expression']
    (out / (name + '.pq')).write_text(expression + '\n', encoding='utf-8-sig')
    m_parts.append('// Consulta: ' + name + '\n' + expression)
    for match in re.finditer(r'Query\s*=\s*"((?:[^"]|"")*)"', expression):
        sql = match.group(1).replace('""', '"').replace('#(lf)', '\n').replace('#(tab)', '\t').replace('#(cr)', '\r')
        sql_parts.append('-- Consulta: ' + name + '\n' + sql.rstrip(';') + ';')
(out / 'consultas.sql').write_text('\n\n'.join(sql_parts) + '\n', encoding='utf-8-sig')
(out / 'power_query_completo.txt').write_text('\n\n'.join(m_parts) + '\n', encoding='utf-8-sig')
print(f'Extraidas {len(queries)} consultas Power Query e {len(sql_parts)} SQLs para {out}')
