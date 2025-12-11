import { Carga } from './types';

// Simulando dados vindos da API/JSON fornecido
export const CARGAS_MOCK: Carga[] = [
  {
    "dt": "11027329",
    "peso": "28.075,000",
    "regiao": "CONTAGEM",
    "data_hora": "11.11.2025-08:52:00",
    "origem": "LECO - Contagem - MG",
    "clientes": "20114 - PIPE SISTEMAS TUBULARES LTDA",
    "municipio": "CONTAGEM",
    "uf": "MG",
    "itens_material": [
      {
        "material": "30001105",
        "descricao": "RQ 4,75X598 ASTM-A-36",
        "unidade": "KG",
        "quantidade": "27.855,000"
      }
    ],
    "first_seen": "2025-11-11 08:52:00",
    "duration_seconds": 1301606,
    "exit_time": "2025-11-25 10:29:17"
  },
  {
    "dt": "11027453",
    "peso": "33.030,000",
    "regiao": "BETIM",
    "data_hora": "07.11.2025-07:50:00",
    "origem": "LEBE - Betim - MG",
    "clientes": "36066 - SOLUÇÕES EM AÇO USIMINAS S.A",
    "municipio": "BETIM",
    "uf": "MG",
    "itens_material": [
      {
        "material": "12014207",
        "descricao": "BZ 1,20X1400 GMW3032M-09-ST-S-CR340LA",
        "unidade": "KG",
        "quantidade": "16.890,000"
      }
    ],
    "first_seen": "2025-11-07 07:50:00",
    "duration_seconds": 1650926,
    "exit_time": "2025-11-25 10:29:17"
  },
  {
    "dt": "11030713",
    "peso": "33.422,000",
    "regiao": "CAMPO GRANDE",
    "data_hora": "26.11.2025-10:16:00",
    "origem": "ZGUA - Guarulhos: Bonsucesso - SP",
    "clientes": "9829 - C.G. COMERCIO, INDUSTRIA E SERVICOS",
    "municipio": "CAMPO GRANDE",
    "uf": "MS",
    "itens_material": [
      {
        "material": "10000959",
        "descricao": "BQ 2,00X1200 USI-CIVIL-300",
        "unidade": "KG",
        "quantidade": "21.520,000"
      },
      {
        "material": "10004217",
        "descricao": "BQ 3,00X1200 USI-CIVIL-300",
        "unidade": "KG",
        "quantidade": "11.890,000"
      }
    ],
    "first_seen": "2025-11-26 10:16:00",
    "duration_seconds": 566
  },
  {
    "dt": "11030714",
    "peso": "34.923,000",
    "regiao": "CAMPO GRANDE",
    "data_hora": "26.11.2025-10:19:00",
    "origem": "ZGUA - Guarulhos: Bonsucesso - SP",
    "clientes": "27377 - PEFISA INDUSTRIA METALURGICA E COM, 9829 - C.G. COMERCIO, INDUSTRIA E SERVICOS",
    "municipio": "CAMPO GRANDE, CAMPO GRANDE",
    "uf": "MS, MS",
    "itens_material": [
      {
        "material": "10003085",
        "descricao": "BF 1,20X1200 SAE-1006",
        "unidade": "KG",
        "quantidade": "11.610,000"
      },
      {
        "material": "10016526",
        "descricao": "BQ 3,35X1200 USI-CIVIL-300",
        "unidade": "KG",
        "quantidade": "23.280,000"
      }
    ],
    "first_seen": "2025-11-26 10:20:15"
  },
  {
    "dt": "11030578",
    "peso": "36.400,000",
    "regiao": "JOINVILLE",
    "data_hora": "25.11.2025-16:32:00",
    "origem": "ZIPA - Ipatinga - MG (Usiminas)",
    "clientes": "9886 - PALMEIRA IMPLEMENTOS RODOVIARIOS LT",
    "municipio": "JOINVILLE",
    "uf": "SC",
    "itens_material": [
        {
        "material": "34030852",
        "descricao": "CG - LTQ  6,30X1500X3000 ASTM-A-1018-SS3",
        "unidade": "KG",
        "quantidade": "25.090,000"
        }
    ],
    "first_seen": "2025-11-25 16:32:00"
  },
  {
    "dt": "11030579",
    "peso": "36.760,000",
    "regiao": "JOINVILLE",
    "data_hora": "25.11.2025-16:34:00",
    "origem": "ZIPA - Ipatinga - MG (Usiminas)",
    "clientes": "83670 - ACO CARBONO COMERCIAL LTDA",
    "municipio": "BRUSQUE, JOINVILLE",
    "uf": "SC",
    "itens_material": [],
    "first_seen": "2025-11-25 16:34:00"
  },
  {
    "dt": "11030638",
    "peso": "35.170,000",
    "regiao": "SERTÃOZINHO",
    "data_hora": "26.11.2025-07:14:00",
    "origem": "ZIPA - Ipatinga - MG (Usiminas)",
    "clientes": "459 - GASCOM EQUIPAMENTOS INDUSTRIAIS LTD",
    "municipio": "SERTÃOZINHO",
    "uf": "SP",
    "itens_material": [],
    "first_seen": "2025-11-26 07:14:00"
  },
  {
    "dt": "11030677",
    "peso": "25.865,000",
    "regiao": "RIO VERDE",
    "data_hora": "26.11.2025-08:41:00",
    "origem": "ZGUA",
    "clientes": "6439 - RIOFER",
    "municipio": "RIO VERDE",
    "uf": "GO",
    "itens_material": [],
    "first_seen": "2025-11-26 08:41:00"
  },
  {
    "dt": "11029906",
    "peso": "13.426,000",
    "regiao": "NOVA FRIBURGO",
    "data_hora": "21.11.2025-08:53:00",
    "origem": "SL01 - Santa Luzia - MG",
    "clientes": "1134 - HAGA S/A INDUSTRIA E COMERCIO",
    "municipio": "NOVA FRIBURGO",
    "uf": "RJ",
    "itens_material": [],
    "first_seen": "2025-11-21 08:53:00"
  }
];