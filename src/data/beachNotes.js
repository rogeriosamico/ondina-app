// Conteúdo de "Sobre a praia" por praia, exibido em BeachAbout e no HTML pré-renderizado.
// Só entra o que tem fonte: cada campo preenchido precisa de `sources.<campo>`; sem fonte confiável, o campo fica de fora.
// Campos: note, bottom (fundo), level (nível), wind (vento bom; sem ele vale o terral do perfil), season (melhor época),
// crowd, access, hazards (perigos), trivia (curiosidade),
// map { lat, lng } (opcional: ponto do botão do Google Maps, se diferente da coordenada da praia),
// photo { file, width, height, alt, author, license, licenseUrl, sourceUrl, focus } e sources { campo: [fontes] }.
// Valor pode ser string (só a nota) em praia antiga. Conferir tudo com `npm run check:about`.
// photo.focus = object-position do recorte 2:1 (ex.: "50% 100%" mantém a parte de baixo). A foto tem que mostrar o mar no recorte: conferir com `npm run export:about-pdf`.
export const BEACH_NOTES = {
  "Baía Formosa": {
    "note": "O pontal tem fundo de recife, que costuma render mais com a maré subindo ou cheia.",
    "bottom": "Pontal: direita longa sobre pedra e areia. Mar Aberto: beach break de areia.",
    "level": "Pontal: intermediário ou acima.",
    "photo": {
      "file": "/beaches/baia-formosa.jpg",
      "width": 800,
      "height": 600,
      "alt": "Baía Formosa vista do alto, com a foz do rio e a falésia ao fundo",
      "author": "Roberto Oliveira de Azevedo Maia Filho",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_em_Baia_Formosa_RN.JPG"
    },
    "sources": {
      "bottom": [
        "https://www.wannasurf.com/spot/South_America/Brazil/Rio_Grande_Do_Norte/Baia_Formosa/index.html",
        "http://surf.visitbrasil.com/praia/baia-formosa/eng",
        "https://baiaformosa.com.br/conheca/surf/"
      ],
      "level": [
        "https://www.wannasurf.com/spot/South_America/Brazil/Rio_Grande_Do_Norte/Baia_Formosa/index.html",
        "http://surf.visitbrasil.com/praia/baia-formosa/eng",
        "https://baiaformosa.com.br/conheca/surf/"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_em_Baia_Formosa_RN.JPG"
      ]
    }
  },
  "Nazaré": {
    "note": "Pico de ondas grandes: o canhão submarino da Nazaré amplifica o swell, e a nossa previsão não consegue medir esse efeito. Leia o veredito daqui como sinal de energia no mar, não de condição surfável.",
    "photo": {
      "file": "/beaches/nazare.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Nazaré, em Nazaré",
      "author": "Alvesgaspar",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nazaré_February_2013-1.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Nazaré_February_2013-1.jpg"
      ]
    }
  },
  "Paiva": {
    "note": "Fundo de areia, em banco, numa praia virada para leste e nordeste. É a praia que serviu de referência para calibrar o nosso veredito.",
    "bottom": "Areia, em banco.",
    "hazards": "O trecho que vai do Paiva até o Farol, em Olinda, é apontado pelo Cemit como o de maior chance de incidente com tubarão, e as atividades náuticas ali são proibidas. Confira a regra atual antes de entrar.",
    "photo": {
      "file": "/beaches/paiva.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia do Paiva, com coqueiral e ondas quebrando na areia",
      "author": "Elvis Boaventura",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Paiva_(Cabo_de_Santo_Agostinho)_Pernambuco,_Brasil.jpg"
    },
    "sources": {
      "bottom": [
        "ondina/BEACHES.md (ficha do Paiva, calibragem do app; sem fonte externa)"
      ],
      "hazards": [
        "https://www.folhape.com.br/noticias/por-conta-de-tubaroes-cemit-prepara-manual-de-cuidados-durante/265098/"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Paiva_(Cabo_de_Santo_Agostinho)_Pernambuco,_Brasil.jpg"
      ]
    }
  },
  "Jericoacoara": {
    "note": "Beach break virado para o norte e o noroeste. A melhor época costuma ir de dezembro a abril, quando chega swell de nordeste.",
    "bottom": "Areia com pedra.",
    "level": "Iniciante a intermediário (a Malhada é avançada).",
    "photo": {
      "file": "/beaches/jericoacoara.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia de Jericoacoara, com faixa larga de areia e o mar à direita",
      "author": "Daniel BP BR",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_Beach_(89772).jpg",
      "focus": "50% 35%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: mondo.surf, ayonecosystem.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: mondo.surf, ayonecosystem.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Jericoacoara_Beach_(89772).jpg"
      ]
    }
  },
  "Itapuama": {
    "note": "Beach break de areia, vizinha do Paiva e virada para a mesma costa.",
    "bottom": "Areia.",
    "level": "Intermediário.",
    "hazards": "Correnteza pode ser forte e há pedras em alguns trechos. É uma costa com histórico de tubarão, então vale conferir os avisos locais antes de entrar.",
    "photo": {
      "file": "/beaches/itapuama.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia de Itapuama, no Cabo de Santo Agostinho",
      "author": "Josuel21",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Itapuama-Cabo_de_Santo_Agostinho_1.JPG"
    },
    "sources": {
      "bottom": [
        "https://beachsearcher.com/pt/beach/76202235/praia-de-itapuama"
      ],
      "level": [
        "https://swimpass.app/spots/111c2c13-a465-48ea-855c-0e7fecca6256"
      ],
      "hazards": [
        "https://swimpass.app/spots/111c2c13-a465-48ea-855c-0e7fecca6256",
        "ondina-api/docs/fichas-praias.md (Itapuama: shark-risk coast)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Itapuama-Cabo_de_Santo_Agostinho_1.JPG"
      ]
    }
  },
  "Itararé": {
    "note": "Praia de areia dentro da Baía de Santos, em São Vicente. Precisa de swell de sul ou sudoeste para entrar onda."
  },
  "Cacimba do Padre": {
    "note": "Fica no Mar de Dentro, a costa norte de Noronha, com fundo de areia e pedra. É conhecida pelos tubos, na temporada que vai de novembro a abril.",
    "bottom": "Beach break de areia com pedra vulcânica; ondas ocas e potentes.",
    "level": "Avançado a expert.",
    "photo": {
      "file": "/beaches/cacimba-do-padre.jpg",
      "width": 800,
      "height": 533,
      "alt": "Cacimba do Padre, com os morros Dois Irmãos ao fundo",
      "author": "CCINTRA",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fernando_de_Noronha_-_PE-_Cacimba_do_Padre.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, golfinhorotador.org.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, golfinhorotador.org.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Fernando_de_Noronha_-_PE-_Cacimba_do_Padre.jpg"
      ]
    }
  },
  "Itamambuca": {
    "note": "Fundo de areia com foz de rio no canto direito, onde as ondas maiores seguram melhor. É o pico mais consistente de Ubatuba.",
    "bottom": "Areia, com foz de rio.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/itamambuca.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia de Itamambuca, com ondas quebrando e o morro coberto de mata ao fundo",
      "author": "edsonaoki",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ubatuba_itamambuca.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Ubatuba_itamambuca.jpg"
      ]
    }
  },
  "Praia do Francês": {
    "note": "Beach break virado para sul e sudeste, conhecido pelos tubos.",
    "bottom": "Beach break e recife, conforme o pico.",
    "level": "Do iniciante ao avançado, conforme o pico.",
    "photo": {
      "file": "/beaches/praia-do-frances.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia do Francês, com barracas na areia e a linha de recife ao fundo",
      "author": "Daniel Alves",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Francês,_Francês_Beach,_Marechal_Deodoro,_Brazil_(51378953132).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, blog.hotelpontaverde.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, blog.hotelpontaverde.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Francês,_Francês_Beach,_Marechal_Deodoro,_Brazil_(51378953132).jpg"
      ]
    }
  },
  "Praia do Rosa": {
    "note": "Enseada de areia virada para leste, com o canto sul protegido do vento sul.",
    "bottom": "Beach break de areia.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/praia-do-rosa.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia do Rosa vista do alto, com pedras na ponta e a enseada ao fundo",
      "author": "AndreaSimone",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Rosa_1.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Rosa_1.jpg"
      ]
    }
  },
  "Prado - Corumbau": {
    "note": "Beach break de costa aberta no sul da Bahia, sem proteção."
  },
  "Ribeira d'Ilhas": {
    "note": "Fundo de rocha e recife plano, na Ericeira. É um pico consistente, que funciona em quase toda maré.",
    "bottom": "Direita de ponta sobre pedra, com um pouco de areia.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/ribeira-d-ilhas.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Ribeira d'Ilhas, em Mafra",
      "author": "GualdimG",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Ribeira_d'Ilhas_01.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, mondo.surf)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, mondo.surf)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Ribeira_d'Ilhas_01.jpg"
      ]
    }
  },
  "Porto de Galinhas": {
    "note": "Costa virada para sudeste, que recebe tanto ondulação de longe quanto a gerada pelo vento local.",
    "bottom": "Quebra em recife.",
    "photo": {
      "file": "/beaches/porto-de-galinhas.jpg",
      "width": 800,
      "height": 511,
      "alt": "Jangadas na maré baixa em Porto de Galinhas",
      "author": "Elvis Boaventura",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Porto_de_Galinhas_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Porto_de_Galinhas_-_panoramio.jpg"
      ]
    }
  },
  "Maracaípe": {
    "note": "Beach break bem consistente, vizinho de Porto de Galinhas.",
    "bottom": "Beach break de areia, com esquerdas e direitas.",
    "level": "Dificuldade média.",
    "photo": {
      "file": "/beaches/maracaipe.jpg",
      "width": 800,
      "height": 568,
      "alt": "Praia de Maracaípe, com areia larga e coqueiral ao fundo",
      "author": "Leandro Neumann Ciuffo",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Maracaípe-PE.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: waves.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: waves.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Maracaípe-PE.jpg"
      ]
    }
  },
  "Madeiro": {
    "note": "Praia virada para o norte, dentro de uma baía, com laje no fundo mais afastado e banco de areia na sequência.",
    "bottom": "Pedra e recife no fim da praia, areia no meio.",
    "level": "Iniciante a intermediário.",
    "map": {
      "lat": -6.222582,
      "lng": -35.070959
    },
    "photo": {
      "file": "/beaches/madeiro.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia do Madeiro vista do alto, com a ponta de pedra e a falésia",
      "author": "Gustavo Mitilene Cordeiro",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pontinha_do_Madeiro_-_Praia_do_Madeiro_-_Pipa.jpg"
    },
    "sources": {
      "bottom": [
        "https://pipa.com.br/picos-de-surf-em-pipa/",
        "https://pipanoticias.com.br/voce-sabia-que-a-praia-da-pipa-tem-picos-de-surf-para-todos-os-niveis/",
        "https://www.mondo.surf/surf-spot/madeiro/guide/12860"
      ],
      "level": [
        "https://pipa.com.br/picos-de-surf-em-pipa/",
        "https://pipanoticias.com.br/voce-sabia-que-a-praia-da-pipa-tem-picos-de-surf-para-todos-os-niveis/",
        "https://www.mondo.surf/surf-spot/madeiro/guide/12860"
      ],
      "map": [
        "https://maps.app.goo.gl/pMSASGce1sfqDmQs6 (ponto indicado pelo usuário)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Pontinha_do_Madeiro_-_Praia_do_Madeiro_-_Pipa.jpg"
      ]
    }
  },
  "Supertubos": {
    "note": "Fundo de areia, em Peniche, com um dos tubos mais fortes da Europa.",
    "bottom": "Beach break de areia, oco e pesado.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/supertubos.jpg",
      "width": 800,
      "height": 600,
      "alt": "Dunas e a praia dos Supertubos, em Peniche",
      "author": "Vitor Oliveira",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Medão-Supertubos_(_Portugal_).jpg",
      "focus": "50% 25%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: mondo.surf, thesurfatlas.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: mondo.surf, thesurfatlas.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Medão-Supertubos_(_Portugal_).jpg"
      ]
    }
  },
  "Praia Grande": {
    "note": "Beach break de areia, grande e versátil, com várias escolas de surf. Em dias menores, é boa para iniciante e longboard.",
    "bottom": "Beach break de areia, com um pequeno recife no extremo norte.",
    "level": "Todos os níveis com mar pequeno; pesada no inverno.",
    "photo": {
      "file": "/beaches/praia-grande.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Praia Grande, em Sintra",
      "author": "GualdimG",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2025-08-17_Colares,_Praia_Grande.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: mondo.surf, thesurfatlas.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: mondo.surf, thesurfatlas.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:2025-08-17_Colares,_Praia_Grande.jpg"
      ]
    }
  },
  "Engenhoca": {
    "bottom": "Areia; onda cheia e mansa, boa de longboard.",
    "level": "Iniciante a intermediário.",
    "photo": {
      "file": "/beaches/engenhoca.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Engenhoca, em Itacaré",
      "author": "Marinelson Almeida - Traveling through Brazil",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Engenhoca_-_Itacaré_-_Ba._(8552584858).jpg",
      "focus": "50% 100%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: itacare.com.br, bahiaterra.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: itacare.com.br, bahiaterra.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Engenhoca_-_Itacaré_-_Ba._(8552584858).jpg"
      ]
    }
  },
  "Farol da Barra": {
    "bottom": "Ponta de pedra e recife, com esquerdas longas.",
    "level": "Boa de longboard; precisa de swell grande para entrar.",
    "photo": {
      "file": "/beaches/farol-da-barra.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Farol da Barra, em Salvador",
      "author": "Paul R. Burley",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Farol_da_Barra_Salvador_2017-12322.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, bahiaterra.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, bahiaterra.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Farol_da_Barra_Salvador_2017-12322.jpg"
      ]
    }
  },
  "Havaizinho": {
    "bottom": "Areia com pedras espalhadas; onda inconsistente.",
    "photo": {
      "file": "/beaches/havaizinho.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Havaizinho, em Itacaré",
      "author": "MARIA",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:PRAIA_DO_HAVAIZINHO.JPG"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: itacare.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:PRAIA_DO_HAVAIZINHO.JPG"
      ]
    }
  },
  "Ipitanga": {
    "bottom": "Beach break de areia, forte e tubular.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: bahiaterra.com, surf-forecast.com)"
      ]
    }
  },
  "Itacarezinho": {
    "bottom": "Picos de areia com algum recife e pedra; ondas fortes e rápidas.",
    "photo": {
      "file": "/beaches/itacarezinho.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Itacarezinho, em Itacaré",
      "author": "Marinelson Almeida - Traveling through Brazil",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Itacarézinho_-_Itacaré_-_Bahia_-_Brasil_(8552602430).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, itacare.surf)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Itacarézinho_-_Itacaré_-_Bahia_-_Brasil_(8552602430).jpg"
      ]
    }
  },
  "Itacimirim": {
    "bottom": "Areia e recife de coral.",
    "level": "Iniciante e longboard; o Quebra-Coco pesa mais com swell grande.",
    "photo": {
      "file": "/beaches/itacimirim.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Itacimirim, em Camaçari",
      "author": "Paulo SP/ Wikimedia",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Itacimirim,_Camaçari,_Bahia_-_2025-07-29_-_DSCN8491.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Itacimirim,_Camaçari,_Bahia_-_2025-07-29_-_DSCN8491.jpg"
      ]
    }
  },
  "Itapuã": {
    "bottom": "Predominam bancos de pedra; também tem beach break.",
    "level": "O pico do Farol de Itapuã é avançado.",
    "photo": {
      "file": "/beaches/itapua.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Itapuã, em Salvador",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MARCIO_FILHO_PRAIA_DE_ITAPUA_SALVADOR_BAHIA_(26207751207).jpg",
      "focus": "50% 100%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, surf-forecast.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, surf-forecast.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:MARCIO_FILHO_PRAIA_DE_ITAPUA_SALVADOR_BAHIA_(26207751207).jpg"
      ]
    }
  },
  "Jardim de Alah": {
    "bottom": "Beach break com pedras espalhadas.",
    "hazards": "Correnteza forte.",
    "photo": {
      "file": "/beaches/jardim-de-alah.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Jardim de Alah, em Salvador",
      "author": "enioprado",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Salvador_-_panoramio_(4).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ],
      "hazards": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Salvador_-_panoramio_(4).jpg"
      ]
    }
  },
  "Ondina": {
    "bottom": "Ponta de pedra (Tony's) e beach break de areia e pedra (Praia da Onda).",
    "photo": {
      "file": "/beaches/ondina.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Ondina, em Salvador",
      "author": "Túllio F",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Ondina_em_Salvador.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Ondina_em_Salvador.jpg"
      ]
    }
  },
  "Praia do Forte": {
    "bottom": "Recife de coral raso.",
    "level": "Não é para iniciante.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, bahiaterra.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, bahiaterra.com)"
      ]
    }
  },
  "Prainha de Itacaré": {
    "bottom": "Beach break de areia, forte e oco.",
    "level": "Intermediário.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br)"
      ]
    }
  },
  "Resende": {
    "bottom": "Beach break de areia e recife, com esquerdas e direitas.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, bahiaterra.com)"
      ]
    }
  },
  "Stella Maris": {
    "bottom": "Beach break de areia, com bancos de pedra por perto.",
    "level": "Avançado.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, wannasurf.com, bahiaterra.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surfbahia.com.br, wannasurf.com, bahiaterra.com)"
      ]
    }
  },
  "Tiririca": {
    "bottom": "Beach break de areia, com pedras nas laterais; ondas rápidas e ocas.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/tiririca.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Tiririca, em Itacaré",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MARCIO_FILHO_PRAIA_DA_TIRIRICA_ITACARE_BAHIA_(39166235760).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: essaeminhaonda.com, bahiaterra.com, itacare.surf)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: essaeminhaonda.com, bahiaterra.com, itacare.surf)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:MARCIO_FILHO_PRAIA_DA_TIRIRICA_ITACARE_BAHIA_(39166235760).jpg"
      ]
    }
  },
  "Paracuru": {
    "bottom": "Recife de pedra e areia.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/paracuru.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Paracuru, em Paracuru",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:JADEQUEIROZ_PARACURU_PRAIA_DA_MUNGUBA_CEARA_(27035046238).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: beachshow.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: beachshow.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:JADEQUEIROZ_PARACURU_PRAIA_DA_MUNGUBA_CEARA_(27035046238).jpg"
      ]
    }
  },
  "Praia do Futuro": {
    "bottom": "Beach break de areia.",
    "level": "Do iniciante ao experiente.",
    "photo": {
      "file": "/beaches/praia-do-futuro.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Praia do Futuro, em Fortaleza",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:JADEQUEIROZ_PRAIA_DO_FUTURO_FORTALEZA_CE_(40209530245).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: visitepraiadofuturo.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: visitepraiadofuturo.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:JADEQUEIROZ_PRAIA_DO_FUTURO_FORTALEZA_CE_(40209530245).jpg"
      ]
    }
  },
  "Taíba": {
    "bottom": "Areia com um pouco de pedra; tem pico de ponta e de beach break.",
    "level": "Iniciante a intermediário.",
    "photo": {
      "file": "/beaches/taiba.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Taíba, em São Gonçalo do Amarante",
      "author": "RSBelo",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Quebra_mar_na_praia_da_Taíba_-_Ceará.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: beachshow.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: beachshow.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Quebra_mar_na_praia_da_Taíba_-_Ceará.jpg"
      ]
    }
  },
  "Regência": {
    "bottom": "Foz de rio com areia; ondas longas e ocas.",
    "hazards": "Correnteza forte.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wikipedia.org)"
      ],
      "hazards": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wikipedia.org)"
      ]
    }
  },
  "Praia das Maçãs": {
    "bottom": "Beach break de areia com pedras.",
    "photo": {
      "file": "/beaches/praia-das-macas.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Praia das Maçãs, em Sintra",
      "author": "Teves Costa",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_das_Maçãs_(22451737047).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: thesurfatlas.com, mondo.surf)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_das_Maçãs_(22451737047).jpg"
      ]
    }
  },
  "Praia do Magoito": {
    "bottom": "Pedra e recife com areia; tem pico de ponta e de beach break.",
    "photo": {
      "file": "/beaches/praia-do-magoito.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Praia do Magoito, em Sintra",
      "author": "Alexkom000",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2026-09-05_Praia_do_Magoito,_São_João_das_Lampas_1.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, mondo.surf, thesurfatlas.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:2026-09-05_Praia_do_Magoito,_São_João_das_Lampas_1.jpg"
      ]
    }
  },
  "Bessa": {
    "bottom": "Areia.",
    "photo": {
      "file": "/beaches/bessa.jpg",
      "width": 800,
      "height": 521,
      "alt": "Praia Bessa, em João Pessoa",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Bessa,_João_Pessoa_(PB).jpg",
      "focus": "50% 100%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf.visitbrasil.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Bessa,_João_Pessoa_(PB).jpg"
      ]
    }
  },
  "Intermares": {
    "level": "Todos os níveis; ondas pequenas.",
    "photo": {
      "file": "/beaches/intermares.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Intermares, em Cabedelo",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Intermares,_Cabedelo_(PB).jpg"
    },
    "sources": {
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: jornaldaparaiba.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Intermares,_Cabedelo_(PB).jpg"
      ]
    }
  },
  "Praia de Campina": {
    "level": "Boa para iniciante; ondas longas.",
    "sources": {
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: jornaldaparaiba.com.br)"
      ]
    }
  },
  "Boldró": {
    "bottom": "Laje de recife rasa.",
    "level": "Avançado.",
    "photo": {
      "file": "/beaches/boldro.jpg",
      "width": 800,
      "height": 565,
      "alt": "Praia Boldró, em Fernando de Noronha",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BRUNO_LIMA_PRAIA_DO_BOLDRO_FERNANDO_DE_NORONHA_PE_(40934080222).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: beachshow.com.br, pranchanova.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: beachshow.com.br, pranchanova.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:BRUNO_LIMA_PRAIA_DO_BOLDRO_FERNANDO_DE_NORONHA_PE_(40934080222).jpg"
      ]
    }
  },
  "Olinda": {
    "hazards": "O surf em Olinda só é permitido na Praia do Zé Pequeno. A informação é de uma matéria sem data, então confira a regra atual.",
    "photo": {
      "file": "/beaches/olinda.jpg",
      "width": 800,
      "height": 565,
      "alt": "Praia Olinda, em Olinda",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BRUNO_LIMA_PRAIA_DO_FAROL_OLINDA_PE_(40866204412).jpg"
    },
    "sources": {
      "hazards": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: olinda.pe.gov.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:BRUNO_LIMA_PRAIA_DO_FAROL_OLINDA_PE_(40866204412).jpg"
      ]
    }
  },
  "Praia da Conceição": {
    "bottom": "Beach break de areia; mais fácil que a Cacimba do Padre.",
    "photo": {
      "file": "/beaches/praia-da-conceicao.jpg",
      "width": 800,
      "height": 565,
      "alt": "Praia Praia da Conceição, em Fernando de Noronha",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BRUNO_LIMA_PRAIA_DA_CONCEICAO_FERNANDO_DE_NORONHA_PE_(26104430407).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: golfinhorotador.org.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:BRUNO_LIMA_PRAIA_DA_CONCEICAO_FERNANDO_DE_NORONHA_PE_(26104430407).jpg"
      ]
    }
  },
  "Serrambi": {
    "bottom": "Recife raso, com esquerdas e direitas.",
    "level": "Intermediário a expert.",
    "photo": {
      "file": "/beaches/serrambi.jpg",
      "width": 800,
      "height": 534,
      "alt": "Praia Serrambi, em Ipojuca",
      "author": "JL MACHADO",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Serrambi_-_Ipojuca_-_PE_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: enter.travel, yeeew.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: enter.travel, yeeew.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Serrambi_-_Ipojuca_-_PE_-_panoramio.jpg"
      ]
    }
  },
  "Pedra do Sal": {
    "bottom": "Pedras ao redor da ponta e praia de areia.",
    "trivia": "É o principal pico de surf do Piauí.",
    "photo": {
      "file": "/beaches/pedra-do-sal.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Pedra do Sal, em Parnaíba",
      "author": "Robertooaraujo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Pedra_do_Sal_Parnaíba.JPG"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: lkbsports.com, blog.ecoadventure.tur.br)"
      ],
      "trivia": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: lkbsports.com, blog.ecoadventure.tur.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_da_Pedra_do_Sal_Parnaíba.JPG"
      ]
    }
  },
  "Arpoador": {
    "bottom": "Banco de areia ao lado da pedra, com esquerdas.",
    "level": "De iniciante em dia pequeno a experiente.",
    "crowd": "Muito cheio.",
    "photo": {
      "file": "/beaches/arpoador.jpg",
      "width": 800,
      "height": 392,
      "alt": "Pedra do Arpoador e o mar, com a Praia de Ipanema ao fundo",
      "author": "Pribruder",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Arpoador_(2022).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br, guiario.net)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br, guiario.net)"
      ],
      "crowd": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br, guiario.net)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Arpoador_(2022).jpg"
      ]
    }
  },
  "Barra da Tijuca (Pepê)": {
    "bottom": "Beach break de areia, com bancos que mudam.",
    "level": "Todos os níveis, conforme o dia.",
    "photo": {
      "file": "/beaches/barra-da-tijuca-pepe.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Barra da Tijuca (Pepê), em Rio de Janeiro",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BrunaPrado_PraiadaBarradaTijuca_RJ_(40254816474).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: guiario.net, riosurfpage.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: guiario.net, riosurfpage.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:BrunaPrado_PraiadaBarradaTijuca_RJ_(40254816474).jpg"
      ]
    }
  },
  "Grumari": {
    "bottom": "Beach break de areia, forte.",
    "level": "Em dia pequeno, serve para iniciante.",
    "hazards": "Correnteza forte.",
    "photo": {
      "file": "/beaches/grumari.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Grumari, em Rio de Janeiro",
      "author": "Marinelson Almeida - Traveling through Brazil",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Grumari_-_Rio_de_Janeiro_-_Brasil_(17172989538).jpg",
      "focus": "50% 100%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br)"
      ],
      "hazards": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Grumari_-_Rio_de_Janeiro_-_Brasil_(17172989538).jpg"
      ]
    }
  },
  "Itacoatiara": {
    "bottom": "Beach break de areia, muito pesado e oco.",
    "level": "Experiente.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wikipedia.org, lance.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wikipedia.org, lance.com.br)"
      ]
    }
  },
  "Macumba": {
    "bottom": "Areia; ondas longas e cheias.",
    "level": "Boa para iniciante e longboard.",
    "photo": {
      "file": "/beaches/macumba.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Macumba, em Rio de Janeiro",
      "author": "VinnyWiki",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Macumba_II_-_Rio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, adrenalina10.com, curtarj.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, adrenalina10.com, curtarj.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_da_Macumba_II_-_Rio.jpg"
      ]
    }
  },
  "Prainha": {
    "bottom": "Beach break de areia, potente.",
    "level": "Todos os níveis com mar pequeno; exigente com mar grande.",
    "crowd": "Costuma ter muita gente.",
    "photo": {
      "file": "/beaches/prainha.jpg",
      "width": 800,
      "height": 531,
      "alt": "Praia Prainha, em Rio de Janeiro",
      "author": "TMbux",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Prainha_-_panoramio_(2).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br, guiario.net)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br, guiario.net)"
      ],
      "crowd": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, curtarj.com.br, guiario.net)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Prainha_-_panoramio_(2).jpg"
      ]
    }
  },
  "São Conrado": {
    "bottom": "Beach break de areia, oco e pesado.",
    "level": "Intermediário a expert.",
    "photo": {
      "file": "/beaches/sao-conrado.jpg",
      "width": 800,
      "height": 531,
      "alt": "Praia São Conrado, em Rio de Janeiro",
      "author": "Rafael Rabello de Barros",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Azul_da_Praia_de_São_Conrado.JPG"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, guiario.net, wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: riosurfpage.com.br, guiario.net, wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Azul_da_Praia_de_São_Conrado.JPG"
      ]
    }
  },
  "Ponta Negra": {
    "bottom": "Beach break, com esquerdas e direitas.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/ponta-negra.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Ponta Negra, em Natal",
      "author": "Ppulbatu",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Foto_da_manhã_na_Praia_de_Ponta_Negra.jpg",
      "focus": "50% 30%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Foto_da_manhã_na_Praia_de_Ponta_Negra.jpg"
      ]
    }
  },
  "Cassino": {
    "bottom": "Banco de areia.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/cassino.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Cassino, em Rio Grande",
      "author": "Julião Freitas Martinez",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Maior_praia_do_Mundo_-_Praia_do_Cassino.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Maior_praia_do_Mundo_-_Praia_do_Cassino.jpg"
      ]
    }
  },
  "Praia da Cal": {
    "bottom": "Beach break de areia com pedra.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/praia-da-cal.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Praia da Cal, em Torres",
      "author": "Eugenio Hansen, OFS",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Cal_-_Torres_-_Brasil.JPG"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_da_Cal_-_Torres_-_Brasil.JPG"
      ]
    }
  },
  "Tramandaí": {
    "bottom": "Beach break de areia.",
    "level": "Todos os níveis; bom para iniciante.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ]
    }
  },
  "Barra da Lagoa": {
    "bottom": "Beach break de areia, com ondas macias.",
    "level": "Iniciante.",
    "photo": {
      "file": "/beaches/barra-da-lagoa.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Barra da Lagoa, em Florianópolis",
      "author": "Larissa Fraga",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Barra_da_Lagoa_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Barra_da_Lagoa_-_panoramio.jpg"
      ]
    }
  },
  "Campeche": {
    "bottom": "Banco de areia.",
    "level": "As direitas pedem experiência; os outros picos servem de iniciante a intermediário.",
    "photo": {
      "file": "/beaches/campeche.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Campeche, em Florianópolis",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:DanielVianna_Praia_do_Campeche_Florianopolis_SC_(41528477152).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:DanielVianna_Praia_do_Campeche_Florianopolis_SC_(41528477152).jpg"
      ]
    }
  },
  "Ferrugem": {
    "bottom": "Banco de areia; potente em dia grande.",
    "photo": {
      "file": "/beaches/ferrugem.jpg",
      "width": 800,
      "height": 473,
      "alt": "Praia Ferrugem, em Garopaba",
      "author": "Moises João Lopes",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pedras_na_Praia_da_Ferrugem.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Pedras_na_Praia_da_Ferrugem.jpg"
      ]
    }
  },
  "Joaquina": {
    "bottom": "Beach break de areia, potente.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/joaquina.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia da Joaquina, com ondas na areia e as dunas ao fundo",
      "author": "Lionel Baur",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia-Joaquina-Florianopolis.JPG"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia-Joaquina-Florianopolis.JPG"
      ]
    }
  },
  "Mariscal": {
    "bottom": "Beach break de areia.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/mariscal.jpg",
      "width": 800,
      "height": 599,
      "alt": "Praia Mariscal, em Bombinhas",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_do_Mariscal_Bombinhas_SC_(39151781020).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_do_Mariscal_Bombinhas_SC_(39151781020).jpg"
      ]
    }
  },
  "Moçambique": {
    "bottom": "Beach break de areia, longo.",
    "hazards": "Correnteza forte.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, wannasurf.com)"
      ],
      "hazards": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, wannasurf.com)"
      ]
    }
  },
  "Praia Brava": {
    "bottom": "Beach break de areia, oco e rápido.",
    "level": "Todos os níveis.",
    "photo": {
      "file": "/beaches/praia-brava.jpg",
      "width": 800,
      "height": 385,
      "alt": "Praia Praia Brava, em Itajaí",
      "author": "Eduardo Marquetti - on Flickr",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Brava_Itajaí.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Brava_Itajaí.jpg"
      ]
    }
  },
  "Praia Mole": {
    "bottom": "Beach break de areia.",
    "hazards": "Correnteza forte.",
    "photo": {
      "file": "/beaches/praia-mole.jpg",
      "width": 800,
      "height": 530,
      "alt": "Praia Praia Mole, em Florianópolis",
      "author": "oscar fava",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mole_temprano_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: florianopolisguide.com, wannasurf.com)"
      ],
      "hazards": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: florianopolisguide.com, wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Mole_temprano_-_panoramio.jpg"
      ]
    }
  },
  "Santinho": {
    "bottom": "Beach break de areia, com um pouco de recife; potente.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/santinho.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Santinho, em Florianópolis",
      "author": "Piloto de monóculo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monumento_na_Praia_do_Santinho.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com, florianopolisguide.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Monumento_na_Praia_do_Santinho.jpg"
      ]
    }
  },
  "Silveira": {
    "bottom": "Direita de ponta sobre pedra e areia, potente.",
    "level": "Surfistas experientes.",
    "photo": {
      "file": "/beaches/silveira.jpg",
      "width": 800,
      "height": 534,
      "alt": "Praia Silveira, em Garopaba",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_do_Silveira_Garopaba_SC_(26162842317).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_do_Silveira_Garopaba_SC_(26162842317).jpg"
      ]
    }
  },
  "Vila (Imbituba)": {
    "bottom": "Areia; potente.",
    "level": "Intermediário a experiente.",
    "photo": {
      "file": "/beaches/vila-imbituba.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Vila (Imbituba), em Imbituba",
      "author": "Moises João Lopes",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Vila.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_da_Vila.jpg"
      ]
    }
  },
  "Baleia": {
    "bottom": "Beach break de areia; ondas mais cheias.",
    "level": "Todos os níveis.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, aburguetesurf.blogspot.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, aburguetesurf.blogspot.com)"
      ]
    }
  },
  "Boiçucanga": {
    "bottom": "Beach break de areia, que costuma fechar na beira; raramente fica bom.",
    "photo": {
      "file": "/beaches/boicucanga.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Boiçucanga, em São Sebastião",
      "author": "Larissa Fraga",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:São_Sebastião_-_Praia_de_Boiçucanga_-_panoramio_(12).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, aburguetesurf.blogspot.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:São_Sebastião_-_Praia_de_Boiçucanga_-_panoramio_(12).jpg"
      ]
    }
  },
  "Camburi": {
    "bottom": "Bancos de areia, com recife no canto esquerdo; ondas fortes e rápidas.",
    "photo": {
      "file": "/beaches/camburi.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Camburi, em São Sebastião",
      "author": "Larissa Fraga",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:São_Sebastião_-_Praia_de_Cambury_-_panoramio_(2).jpg",
      "focus": "50% 30%"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:São_Sebastião_-_Praia_de_Cambury_-_panoramio_(2).jpg"
      ]
    }
  },
  "Félix": {
    "bottom": "Beach break de areia, tubular.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/felix.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Félix, em Ubatuba",
      "author": "Sofia Prado",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ubatuba_-_Praia_do_Felix-_a_amiga_Maria_Evelyna_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Ubatuba_-_Praia_do_Felix-_a_amiga_Maria_Evelyna_-_panoramio.jpg"
      ]
    }
  },
  "Guaiúba": {
    "bottom": "Beach break; tem tubos com swell grande de sul.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, wannasurf.com)"
      ]
    }
  },
  "José Menino": {
    "bottom": "Pico no quebra-mar, protegido; costuma ficar pequeno.",
    "photo": {
      "file": "/beaches/jose-menino.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia José Menino, em Santos",
      "author": "Photograph by Mike Peel (www.mikepeel.net).",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:At_Santos,_Brazil_2018_278.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:At_Santos,_Brazil_2018_278.jpg"
      ]
    }
  },
  "Juquehy": {
    "bottom": "Beach break de areia, com vários canais.",
    "photo": {
      "file": "/beaches/juquehy.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Juquehy, em São Sebastião",
      "author": "Larissa Fraga",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Juquehy_BRA(2).jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: wannasurf.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Juquehy_BRA(2).jpg"
      ]
    }
  },
  "Maresias": {
    "bottom": "Beach break de areia, com vários bancos e tubos fortes.",
    "level": "Avançado.",
    "photo": {
      "file": "/beaches/maresias.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Maresias, em São Sebastião",
      "author": "Flickr user: Ana Paula Hirama https://www.flickr.com/photos/",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Maresias_beach.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, aburguetesurf.blogspot.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, aburguetesurf.blogspot.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Maresias_beach.jpg"
      ]
    }
  },
  "Paúba": {
    "bottom": "Shore break pesado sobre areia rasa.",
    "level": "Expert.",
    "photo": {
      "file": "/beaches/pauba.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Paúba, em São Sebastião",
      "author": "Alex Alberto",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Paúba,_São_Sebastião_-_SP,_Brazil_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Paúba,_São_Sebastião_-_SP,_Brazil_-_panoramio.jpg"
      ]
    }
  },
  "Praia Grande (Ubatuba)": {
    "bottom": "Beach break de areia.",
    "level": "Do iniciante ao avançado, conforme o tamanho.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com)"
      ]
    }
  },
  "Tenório": {
    "level": "Iniciante.",
    "photo": {
      "file": "/beaches/tenorio.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Tenório, em Ubatuba",
      "author": "Tatiane Aparecida Domingues da Silva",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Tenório_por_Tatiane_Domingues.jpg"
    },
    "sources": {
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: surf-forecast.com, curiosidadesdeubatuba.com.br)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Tenório_por_Tatiane_Domingues.jpg"
      ]
    }
  },
  "Vermelha do Centro": {
    "bottom": "Areia, com shore break inclinado e oco.",
    "level": "Avançado.",
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, curiosidadesdeubatuba.com.br)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, curiosidadesdeubatuba.com.br)"
      ]
    }
  },
  "Vermelha do Norte": {
    "bottom": "Beach break rápido e tubular.",
    "level": "Intermediário a avançado.",
    "photo": {
      "file": "/beaches/vermelha-do-norte.jpg",
      "width": 800,
      "height": 603,
      "alt": "Praia Vermelha do Norte, em Ubatuba",
      "author": "enioprado",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_vermelha_do_norte_-_panoramio.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, surf-forecast.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: pranchanova.com, surf-forecast.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_vermelha_do_norte_-_panoramio.jpg"
      ]
    }
  },
  "Scheveningen": {
    "bottom": "Beach break de areia, com píer.",
    "level": "Iniciante a intermediário.",
    "photo": {
      "file": "/beaches/scheveningen.jpg",
      "width": 800,
      "height": 485,
      "alt": "Praia Scheveningen, em Haia",
      "author": "Michielverbeek",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Den_Haag-Scheveningen,_de_Pier_IMG_0095_2021-08-04_10.46.jpg"
    },
    "sources": {
      "bottom": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: thesurfatlas.com)"
      ],
      "level": [
        "ondina-api/docs/fichas-praias.md (fontes citadas lá: thesurfatlas.com)"
      ],
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Den_Haag-Scheveningen,_de_Pier_IMG_0095_2021-08-04_10.46.jpg"
      ]
    }
  },
  "Arembepe": {
    "photo": {
      "file": "/beaches/arembepe.jpg",
      "width": 800,
      "height": 531,
      "alt": "Praia Arembepe, em Camaçari",
      "author": "Turismo Bahia",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Costa_Coqueiros_-_Arembepe_-_praia.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Costa_Coqueiros_-_Arembepe_-_praia.jpg"
      ]
    }
  },
  "Atalaia": {},
  "Barra de Camaratuba": {},
  "Brava (Búzios)": {
    "photo": {
      "file": "/beaches/brava-buzios.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Brava (Búzios), em Armação dos Búzios",
      "author": "Juh oliveira87",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Brava_-_Búzios.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Brava_-_Búzios.jpg"
      ]
    }
  },
  "Buracão": {
    "photo": {
      "file": "/beaches/buracao.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Buracão, em Salvador",
      "author": "Arteiromax",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_buracao_no_Rio_vermelho_em_Salvador.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_buracao_no_Rio_vermelho_em_Salvador.jpg"
      ]
    }
  },
  "Calhau": {
    "photo": {
      "file": "/beaches/calhau.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Calhau, em São Luís",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:DouglasJunior_Praia_do_Calhau_São_Luis_MA_(25992414547).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:DouglasJunior_Praia_do_Calhau_São_Luis_MA_(25992414547).jpg"
      ]
    }
  },
  "Canoa Quebrada": {
    "photo": {
      "file": "/beaches/canoa-quebrada.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Canoa Quebrada, em Aracati",
      "author": "Fabiobarros",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vista_aerea_praia_de_canoa_quebrada_-_aracati_-_ceara.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Vista_aerea_praia_de_canoa_quebrada_-_aracati_-_ceara.jpg"
      ]
    }
  },
  "Cepilho": {
    "photo": {
      "file": "/beaches/cepilho.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Cepilho, em Paraty",
      "author": "Masajualves",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Cepilho,_Um_Encanto.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Cepilho,_Um_Encanto.jpg"
      ]
    }
  },
  "Flamengo": {
    "photo": {
      "file": "/beaches/flamengo.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Flamengo, em Salvador",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MARCIO_FILHO_PRAIA_DO_FLAMENGO_SALVADOR_BAHIA_(26207741057).jpg",
      "focus": "50% 100%"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:MARCIO_FILHO_PRAIA_DO_FLAMENGO_SALVADOR_BAHIA_(26207741057).jpg"
      ]
    }
  },
  "Flecheiras": {
    "photo": {
      "file": "/beaches/flecheiras.jpg",
      "width": 800,
      "height": 448,
      "alt": "Praia Flecheiras, em Trairi",
      "author": "Marcelo Sazo",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Flecheiras_01.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Flecheiras_01.jpg"
      ]
    }
  },
  "Geribá": {
    "photo": {
      "file": "/beaches/geriba.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Geribá, em Armação dos Búzios",
      "author": "Patrick Montenegro",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Geribá_deserta_durante_a_pandemia_de_COVID-19.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Geribá_deserta_durante_a_pandemia_de_COVID-19.jpg"
      ]
    }
  },
  "Gravatá": {
    "photo": {
      "file": "/beaches/gravata.jpg",
      "width": 800,
      "height": 599,
      "alt": "Praia Gravatá, em Navegantes",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_do_Gravata_Navegantes_SC_(39772223480).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_do_Gravata_Navegantes_SC_(39772223480).jpg"
      ]
    }
  },
  "Guarajuba": {
    "photo": {
      "file": "/beaches/guarajuba.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Guarajuba, em Camaçari",
      "author": "Brisa Ceccon",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Guarajuba_Brasil.jpg",
      "focus": "50% 0%"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Guarajuba_Brasil.jpg"
      ]
    }
  },
  "Guaratuba": {
    "photo": {
      "file": "/beaches/guaratuba.jpg",
      "width": 800,
      "height": 449,
      "alt": "Praia Guaratuba, em Guaratuba",
      "author": "caetano051068",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Guaratuba_PR_-_panoramio.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Guaratuba_PR_-_panoramio.jpg"
      ]
    }
  },
  "Guarita": {
    "photo": {
      "file": "/beaches/guarita.jpg",
      "width": 800,
      "height": 599,
      "alt": "Praia Guarita, em Torres",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Parque_e_praia_da_Guarita_Torres_RS_(39999353205).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Renato_Soares_Parque_e_praia_da_Guarita_Torres_RS_(39999353205).jpg"
      ]
    }
  },
  "Ilha do Mel": {
    "photo": {
      "file": "/beaches/ilha-do-mel.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Ilha do Mel, em Paranaguá",
      "author": "Kelly da Silva KS",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_-_Ilha_do_Mel_-_Paranaguá_-_Paraná.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_-_Ilha_do_Mel_-_Paranaguá_-_Paraná.jpg"
      ]
    }
  },
  "Imbassaí": {
    "photo": {
      "file": "/beaches/imbassai.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Imbassaí, em Mata de São João",
      "author": "Paulo SP/ Wikimedia",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Playa_imbassai,_bahia_-_panoramio.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Playa_imbassai,_bahia_-_panoramio.jpg"
      ]
    }
  },
  "Itaipuaçu": {},
  "Itaúna": {},
  "Jacaraípe": {},
  "Jaconé": {},
  "Janga": {},
  "Japaratinga": {
    "photo": {
      "file": "/beaches/japaratinga.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Japaratinga, em Japaratinga",
      "author": "Yuri Cedrim Lessa",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Japaratinga,_Japaratinga-AL.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Japaratinga,_Japaratinga-AL.jpg"
      ]
    }
  },
  "Massaguaçu": {
    "photo": {
      "file": "/beaches/massaguacu.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Massaguaçu, em Caraguatatuba",
      "author": "Larry LaRose",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Massaguacu_Beach_-_panoramio.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Massaguacu_Beach_-_panoramio.jpg"
      ]
    }
  },
  "Matinhos": {},
  "Peró": {},
  "Piratininga": {
    "photo": {
      "file": "/beaches/piratininga.jpg",
      "width": 800,
      "height": 466,
      "alt": "Praia Piratininga, em Niterói",
      "author": "Mvilela",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_em_Piratininga,_Niterói,_Rio_de_Janeiro,_Brasil.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_em_Piratininga,_Niterói,_Rio_de_Janeiro,_Brasil.jpg"
      ]
    }
  },
  "Pitangueiras": {
    "photo": {
      "file": "/beaches/pitangueiras.jpg",
      "width": 800,
      "height": 450,
      "alt": "Praia Pitangueiras, em Guarujá",
      "author": "Jorge Morales Piderit",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_das_Pitangueiras.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_das_Pitangueiras.jpg"
      ]
    }
  },
  "Placaford": {},
  "Ponta Grossa": {
    "photo": {
      "file": "/beaches/ponta-grossa.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Ponta Grossa, em Icapuí",
      "author": "GLandovsky",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_pedra_furada_e_vermelha_da_Praia_de_Ponta_Grossa.JPG"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:A_pedra_furada_e_vermelha_da_Praia_de_Ponta_Grossa.JPG"
      ]
    }
  },
  "Ponta de Campina": {},
  "Praia Grande (Arraial)": {
    "photo": {
      "file": "/beaches/praia-grande-arraial.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Praia Grande (Arraial), em Arraial do Cabo",
      "author": "Larissa Fraga",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_Grande_-_Arraial_do_Cabo_-_panoramio_(22).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_Grande_-_Arraial_do_Cabo_-_panoramio_(22).jpg"
      ]
    }
  },
  "Praia do Amor": {
    "photo": {
      "file": "/beaches/praia-do-amor.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Praia do Amor, em Tibau do Sul",
      "author": "Gustavo Mitilene Cordeiro",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chapadão_-_Praia_do_Amor_-_Pipa.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Chapadão_-_Praia_do_Amor_-_Pipa.jpg"
      ]
    }
  },
  "Praia do Forte (Cabo Frio)": {
    "photo": {
      "file": "/beaches/praia-do-forte-cabo-frio.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Praia do Forte (Cabo Frio), em Cabo Frio",
      "author": "Eduardo P",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Forte_-_dunas_(2).jpg",
      "focus": "50% 0%"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Forte_-_dunas_(2).jpg"
      ]
    }
  },
  "Praia do Pecado": {
    "photo": {
      "file": "/beaches/praia-do-pecado.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Praia do Pecado, em Macaé",
      "author": "Masajualves",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Pecado.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Pecado.jpg"
      ]
    }
  },
  "Preá": {
    "photo": {
      "file": "/beaches/prea.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Preá, em Cruz",
      "author": "Otávio Nogueira",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Preá-10_(53269697358).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_do_Preá-10_(53269697358).jpg"
      ]
    }
  },
  "Setiba": {
    "photo": {
      "file": "/beaches/setiba.jpg",
      "width": 800,
      "height": 533,
      "alt": "Praia Setiba, em Guarapari",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MarceloMoryan_PraiaDeSetiba_Guarapari_ES_(40200269954).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:MarceloMoryan_PraiaDeSetiba_Guarapari_ES_(40200269954).jpg"
      ]
    }
  },
  "São Miguel do Gostoso": {},
  "Tombo": {
    "photo": {
      "file": "/beaches/tombo.jpg",
      "width": 800,
      "height": 491,
      "alt": "Praia Tombo, em Guarujá",
      "author": "MTur Destinos",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ROGERIO_CASSIMIRO_praia_do_tombo_GUARUJA_SP.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:ROGERIO_CASSIMIRO_praia_do_tombo_GUARUJA_SP.jpg"
      ]
    }
  },
  "Tourinhos": {
    "photo": {
      "file": "/beaches/tourinhos.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Tourinhos, em São Miguel do Gostoso",
      "author": "Allysson Sousa",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tourinhos_(São_Miguel_do_Gostoso).jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_de_Tourinhos_(São_Miguel_do_Gostoso).jpg"
      ]
    }
  },
  "Tucuns": {},
  "Vila (Saquarema)": {
    "photo": {
      "file": "/beaches/vila-saquarema.jpg",
      "width": 800,
      "height": 600,
      "alt": "Praia Vila (Saquarema), em Saquarema",
      "author": "User:Laerte Lima",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Vila,_Saquarema_RJ,_alto_do_morro_da_igreja_Nossa_Senhora_de_Nazareth-_2014-05-28_00-09.jpg"
    },
    "sources": {
      "photo": [
        "https://commons.wikimedia.org/wiki/File:Praia_da_Vila,_Saquarema_RJ,_alto_do_morro_da_igreja_Nossa_Senhora_de_Nazareth-_2014-05-28_00-09.jpg"
      ]
    }
  },
};
