const filmes = [];

const series = [
  {
    "id": 46260,
    "tipo": "serie",
    "titulo": "Naruto",
    "ano": "2002",
    "sinopse": "Momentos antes do nascimento de Naruto Uzumaki, um enorme demônio conhecido como o Kyuubi, a Raposa de Nove Caudas, atacou o vilarejo da folha oculta Konoha, causando destruição. Para pôr fim à devastação de Kyuubi, o líder da aldeia, o quarto Hokage, sacrificou sua vida e selou o monstruoso animal dentro do recém-nascido Naruto. Agora, Naruto é um ninja hiperativo e cabeça dura que ainda vivem em Konoha. Evitado pelos demais habitantes por causa da Kyuubi dentro dele, Naruto se esforça para encontrar seu lugar na aldeia, enquanto o seu ardente desejo de se tornar o Hokage de Konoha o leva a conhecer alguns grandes novos amigos, e também alguns inimigos mortais.",
    "generos": [
      "Animação",
      "Action & Adventure",
      "Sci-Fi & Fantasy"
    ],
    "nota": 8.359,
    "capa": "https://image.tmdb.org/t/p/w500/9ptbVZpKNy5NY9D4zq4KGiYWRQY.jpg",
    "fundo": "https://image.tmdb.org/t/p/w1280/mpsYIytXhDXjI9yYC1Fp1S3PxsS.jpg",
    "temporadas": [
      {
        "numero": 0,
        "nome": "Especiais",
        "episodios": [
          {
            "numero": 1,
            "titulo": "Encontre o Trevo de Quatro Folhas Vermelho!!",
            "imagem": "https://image.tmdb.org/t/p/w500/65V4sYxYbjvUn76dVBcQhIAL25H.jpg",
            "video": ""
          },
          {
            "numero": 2,
            "titulo": "Finalmente um confronto! Jounin VS. Genin !! Torneio Grand Melee indiscriminado !!",
            "imagem": "https://image.tmdb.org/t/p/w500/6zhxMti4FGppnqLHff83mjf0hXy.jpg",
            "video": ""
          }
        ]
      },
      {
        "numero": 1,
        "nome": "Temporada 1",
        "episodios": [
          {
            "numero": 1,
            "titulo": "Naruto Uzumaki Chegando!",
            "imagem": "https://image.tmdb.org/t/p/w500/7xOP0rKDniTZKEaRM7seKfY9SG8.jpg",
            "video": "https://vod-limit-02.playspelis.com/e06988a4eb4c71efaf415114c1ca0102/60b42c077b2f44fc8a7e1d749a8eef30-e07e74a9e9303991113ca6cc322f2c47-ld.m3u8?hdnts=exp=1797986196_acl=/e06988a4eb4c71efaf415114c1ca0102/*_hmac=ee70ad65771dd794f8987d3099645ade4224a2f7e0129d95ad1667e595c7adc4"
          },
          {
            "numero": 2,
            "titulo": "Meu Nome é Konohamaru!",
            "imagem": "https://image.tmdb.org/t/p/w500/5e0sxZupgkWNRvEnSn8CtDaTNck.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/2"
          },
          {
            "numero": 3,
            "titulo": "Sasuke e Sakura: Amigos ou Inimigos?",
            "imagem": "https://image.tmdb.org/t/p/w500/f4TFdgyxCJ7fF8J67WOfSGia1Av.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/3"
          },
          {
            "numero": 4,
            "titulo": "Aprovar ou Reprovar? Um Exercício de Sobrevivência",
            "imagem": "https://image.tmdb.org/t/p/w500/754Qrt6RuRblgazi8LiZ26AkmzK.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/4"
          },
          {
            "numero": 5,
            "titulo": "Você Falhou! A Decisão Final de Kakashi",
            "imagem": "https://image.tmdb.org/t/p/w500/6DUDSdvZIq4ebWB56EXPWNIt7Yp.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/5"
          },
          {
            "numero": 6,
            "titulo": "Uma Missão Perigosa: Uma Aventura no País das Ondas!",
            "imagem": "https://image.tmdb.org/t/p/w500/iFwElDN6atOMRNsTnO2xpGr9cfH.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/6"
          },
          {
            "numero": 7,
            "titulo": "O Assassino da Névoa!",
            "imagem": "https://image.tmdb.org/t/p/w500/hCux6yOMEr0aTASISowEYR5HNm6.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/7"
          },
          {
            "numero": 8,
            "titulo": "O Juramento de Dor",
            "imagem": "https://image.tmdb.org/t/p/w500/aHB9h0MKT9SM56QDpFEAThWmfZw.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/8"
          },
          {
            "numero": 9,
            "titulo": "Kakashi: O Guerreiro Sharingan",
            "imagem": "https://image.tmdb.org/t/p/w500/zPkIKMA53ysQZ2zj5inHwsXA2ME.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/9"
          },
          {
            "numero": 10,
            "titulo": "A Floresta do Chakra",
            "imagem": "https://image.tmdb.org/t/p/w500/mgSDvvVi16W2jDvulu5kHr3Zsrs.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/10"
          },
          {
            "numero": 11,
            "titulo": "A Terra Onde uma Vez um Herói Viveu",
            "imagem": "https://image.tmdb.org/t/p/w500/cvhg1zkpVk67Nap3L9vCmmjhWVZ.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/11"
          },
          {
            "numero": 12,
            "titulo": "Batalha na Ponte! Zabuza Retorna!",
            "imagem": "https://image.tmdb.org/t/p/w500/2BOgs1XwMqakMbh55nFeWO1ad31.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/12"
          },
          {
            "numero": 13,
            "titulo": "O Jutsu Secreto de Haku: Espelhos de Cristais de Gelo",
            "imagem": "https://image.tmdb.org/t/p/w500/rxmDDbuvKzAEmBljTXEntUFJBbS.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/13"
          },
          {
            "numero": 14,
            "titulo": "O Ninja Número Um, Hiperativo e Cabeça Oca Entra na Briga!",
            "imagem": "https://image.tmdb.org/t/p/w500/dsNUKjlGPBKIoH1XYzr25IDxYum.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/14"
          },
          {
            "numero": 15,
            "titulo": "Visibilidade Zero! O Sharingan Desvendado",
            "imagem": "https://image.tmdb.org/t/p/w500/480oLCtY8CkKySvOeO0MyBbMI1b.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/15"
          },
          {
            "numero": 16,
            "titulo": "O Selo Rompido",
            "imagem": "https://image.tmdb.org/t/p/w500/AntqxDoUOQkiuWfCQohBubKKA7.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/16"
          },
          {
            "numero": 17,
            "titulo": "Passado Branco, Ambição Escondida",
            "imagem": "https://image.tmdb.org/t/p/w500/d0FSZc0LLbdEwhZ829dxpCN9b5t.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/17"
          },
          {
            "numero": 18,
            "titulo": "As Armas Conhecidas Como Shinobi",
            "imagem": "https://image.tmdb.org/t/p/w500/fWq5VAWWX2PQ8dZUFvmN8w095tb.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/18"
          },
          {
            "numero": 19,
            "titulo": "O Demônio na Neve",
            "imagem": "https://image.tmdb.org/t/p/w500/vEo04e0vR3tySztQoLVgrBpiVIa.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/19"
          },
          {
            "numero": 20,
            "titulo": "Um Novo Capítulo Começa: A Prova Chunin",
            "imagem": "https://image.tmdb.org/t/p/w500/r6DTT3moIK4CgU5OpmByLdOCU1x.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/20"
          },
          {
            "numero": 21,
            "titulo": "Identifiquem-se: Rivais Novos e Poderosos",
            "imagem": "https://image.tmdb.org/t/p/w500/lTZR0D5mFCmjGqUsvn66QxC0SAO.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/21"
          },
          {
            "numero": 22,
            "titulo": "Desafio Chunin: Rock Lee Contra Sasuke!",
            "imagem": "https://image.tmdb.org/t/p/w500/2YRIgqJVVAycZ0ZZfIN4GQ169qM.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/22"
          },
          {
            "numero": 23,
            "titulo": "Batalha Genin! Os Nove Novatos se Enfrentam!",
            "imagem": "https://image.tmdb.org/t/p/w500/8cusxVCLl6Vhz8z6EwLAvEPp0bV.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/23"
          },
          {
            "numero": 24,
            "titulo": "Liguem os Motores: A Prova Chunin Começa!",
            "imagem": "https://image.tmdb.org/t/p/w500/9GXCX3b9hBg2Dke5Y2UQTdC3h5T.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/24"
          },
          {
            "numero": 25,
            "titulo": "A Décima Pergunta: Tudo ou Nada",
            "imagem": "https://image.tmdb.org/t/p/w500/ggsD7py8c7EDWHheDq2fMeM5JbS.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/25"
          },
          {
            "numero": 26,
            "titulo": "Reportagem Especial: Ao Vivo da Floresta da Morte!",
            "imagem": "https://image.tmdb.org/t/p/w500/c82OEFZfwvhIYDu4L2Wkiu0AidQ.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/26"
          },
          {
            "numero": 27,
            "titulo": "A Prova Chunin 2ª Etapa: A Floresta da Morte!",
            "imagem": "https://image.tmdb.org/t/p/w500/e0GGbezmLS5SVYTgAHQEnB2pfXE.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/27"
          },
          {
            "numero": 28,
            "titulo": "Comer ou Ser Comido: Pânico na Floresta",
            "imagem": "https://image.tmdb.org/t/p/w500/uUuQV1Ywfo4ZLyt5qS67sV64PzT.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/28"
          },
          {
            "numero": 29,
            "titulo": "O Contra-Ataque de Naruto: Nunca se Renda!",
            "imagem": "https://image.tmdb.org/t/p/w500/xO0wT3hZ7BA5ejNGqxYM4rDkrLo.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/29"
          },
          {
            "numero": 30,
            "titulo": "O Sharingan Revivido: Jutsu Chama do Dragão!",
            "imagem": "https://image.tmdb.org/t/p/w500/fow6cCMvQDNTZd4pojbB5n9Biw1.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/30"
          },
          {
            "numero": 31,
            "titulo": "A Promessa do Sobrancelhudo: Amor Eterno e Proteção!!",
            "imagem": "https://image.tmdb.org/t/p/w500/8O4ZB71t8avTJlfeWgjYshH9uO3.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/31"
          },
          {
            "numero": 32,
            "titulo": "Sakura Floresce!",
            "imagem": "https://image.tmdb.org/t/p/w500/upF0XMGkN88cNW5EJ9Fcvrn3BjK.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/32"
          },
          {
            "numero": 33,
            "titulo": "Formação de Batalha: Ino-Shika-Cho!",
            "imagem": "https://image.tmdb.org/t/p/w500/o27QYKY0FWstxJkLaw8k19VMHi1.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/33"
          },
          {
            "numero": 34,
            "titulo": "Akamaru Treme: A Força Cruel de Gaara",
            "imagem": "https://image.tmdb.org/t/p/w500/lgaCuu47RnTkJFSaTGE8oVr0D79.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/34"
          },
          {
            "numero": 35,
            "titulo": "O Segredo do Pergaminho: Não é Permitido Olhar",
            "imagem": "https://image.tmdb.org/t/p/w500/d8LGgOxvDIJgBpBIgypfOT0eJg5.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/35"
          },
          {
            "numero": 36,
            "titulo": "Clone Contra Clone: Os Meus São Melhores do que os Seus!",
            "imagem": "https://image.tmdb.org/t/p/w500/p4k6c0ElCzJfn8ixALdQprUbBXq.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/36"
          },
          {
            "numero": 37,
            "titulo": "Sobrevivendo ao Corte: Os Nove Novatos Juntos Outra Vez!",
            "imagem": "https://image.tmdb.org/t/p/w500/rJhRWpsbk4cVwQsHcql10UalGOB.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/37"
          },
          {
            "numero": 38,
            "titulo": "Estreitando o Campo, Morte Súbita, Eliminação!",
            "imagem": "https://image.tmdb.org/t/p/w500/kEUY1p3yB2zuzs6G0J9zRa3n5vA.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/38"
          },
          {
            "numero": 39,
            "titulo": "O Ciúme do Sobrancelhudo: A Rajada de Leões se Solta!",
            "imagem": "https://image.tmdb.org/t/p/w500/yqXPIz1zU9g4FHbma3Hw4ZwzBv.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/39"
          },
          {
            "numero": 40,
            "titulo": "Kakashi e Orochimaru Cara a Cara",
            "imagem": "https://image.tmdb.org/t/p/w500/ttIRnPMOec3EeQ6DScu0SR2OtnW.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/40"
          },
          {
            "numero": 41,
            "titulo": "Explosão Kunoichi, As Rivais se Enfrentam!",
            "imagem": "https://image.tmdb.org/t/p/w500/3kBlIN2qODUZrcu2POv2mG3l2dZ.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/41"
          },
          {
            "numero": 42,
            "titulo": "A Batalha Final: Cha!",
            "imagem": "https://image.tmdb.org/t/p/w500/mje94QnuzJ0i3E9T41Et5wP5ws.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/42"
          },
          {
            "numero": 43,
            "titulo": "A Kunoichi Assassina e o Tremulo Shikamaru",
            "imagem": "https://image.tmdb.org/t/p/w500/cfyppAV2k3JNOk2w3OSNpy3iXSd.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/43"
          },
          {
            "numero": 44,
            "titulo": "Akamaru se Revela: Quem é o Melhor Cachorro?",
            "imagem": "https://image.tmdb.org/t/p/w500/99FrIir3fl2I4THjM8SMvmSj3MI.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/44"
          },
          {
            "numero": 45,
            "titulo": "Ataque Surpresa: A Arma Secreta de Naruto!",
            "imagem": "https://image.tmdb.org/t/p/w500/bE7SGcJpYQ7nQOgepW8awRopLbC.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/45"
          },
          {
            "numero": 46,
            "titulo": "Batalha Byakugan: Hinata Ganha Coragem!",
            "imagem": "https://image.tmdb.org/t/p/w500/799bK1KRz4M2YrMGyXI1Y1VZmhX.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/46"
          },
          {
            "numero": 47,
            "titulo": "Uma Derrota Digna!!",
            "imagem": "https://image.tmdb.org/t/p/w500/hgUDkVN629NTuACZK4ucL24H7ij.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/47"
          },
          {
            "numero": 48,
            "titulo": "Gaara Contra Rock Lee: O Poder da Juventude Explode!",
            "imagem": "https://image.tmdb.org/t/p/w500/by1hzL5jaQ5AgdP2pxYuPnLbKLo.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/48"
          },
          {
            "numero": 49,
            "titulo": "A Força Oculta de Lee: Um Jutsu Secreto Proibido!",
            "imagem": "https://image.tmdb.org/t/p/w500/kc18Rwed6GBPz7EdwRTedULhsF0.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/49"
          },
          {
            "numero": 50,
            "titulo": "O Quinto Portão: Um Ninja Esplêndido Nasce!!",
            "imagem": "https://image.tmdb.org/t/p/w500/4gpJWjIQqI9bxhzupttFUdycU6m.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/50"
          },
          {
            "numero": 51,
            "titulo": "Uma Sombra na Escuridão: O Perigo se Aproxima de Sasuke!",
            "imagem": "https://image.tmdb.org/t/p/w500/eHcbJbaAc9jn7h5BZivDtJzjnyt.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/51"
          },
          {
            "numero": 52,
            "titulo": "Ebisu Volta: O Treinamento Mais Duro de Naruto!",
            "imagem": "https://image.tmdb.org/t/p/w500/rf92mvS6qERp44wplipu4sZUWXZ.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/52"
          }
        ]
      },
      {
        "numero": 2,
        "nome": "Temporada 2",
        "episodios": [
          {
            "numero": 53,
            "titulo": "Após Muito Tempo: Jiraiya Retorna!",
            "imagem": "https://image.tmdb.org/t/p/w500/ysw0MdJNERzxDfweMrvnNPhaCaR.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/53"
          },
          {
            "numero": 54,
            "titulo": "Jutsu de Invocação: A Sabedoria do Sábio Sapo!!",
            "imagem": "https://image.tmdb.org/t/p/w500/eNydUbgt967IIM5p5Kp10F16XlU.jpg",
            "video": "https://video.playspelis.com/pt/detail/drama/cPVtHzJT6Eo61tycrRTLI-Naruto/54"
          },
          {
            "numero": 55,
            "titulo": "Um Sentimento de Anseio, Uma Flor Cheia de Esperança",
            "imagem": "https://image.tmdb.org/t/p/w500/waR36bJbSNmTqfIpZarSFTAEGla.jpg",
            "video": ""
          },
          {
            "numero": 56,
            "titulo": "Viva ou Morra: Arrisque Tudo Para Ganhar Tudo!",
            "imagem": "https://image.tmdb.org/t/p/w500/1ZIhi0HgNvgKwHouzNGe6SXM1Wx.jpg",
            "video": ""
          },
          {
            "numero": 57,
            "titulo": "Ele Voa! Ele Salta! Ele Espreita! O Sapo Chefe Aparece!!",
            "imagem": "https://image.tmdb.org/t/p/w500/v43wmw6mpecg1k1SXstxcsdvOGA.jpg",
            "video": ""
          },
          {
            "numero": 58,
            "titulo": "Hospital Sitiado: A Mão do Mal Revelada!",
            "imagem": "https://image.tmdb.org/t/p/w500/kvRfpd00BgpPqrn8D1XoA3S28Uq.jpg",
            "video": ""
          },
          {
            "numero": 59,
            "titulo": "As Rodadas Finais: A Corrida Para a Arena de Batalha!",
            "imagem": "https://image.tmdb.org/t/p/w500/bKEmYjZaGJlynmGlFrY7mzMS0ny.jpg",
            "video": ""
          },
          {
            "numero": 60,
            "titulo": "Byakugan Contra Jutsu Clones da Sombra!!",
            "imagem": "https://image.tmdb.org/t/p/w500/rchPkQfy5EV6cJDDectfZC8u55u.jpg",
            "video": ""
          },
          {
            "numero": 61,
            "titulo": "A Derradeira Defesa: No Ponto Zero!",
            "imagem": "https://image.tmdb.org/t/p/w500/r82DlTVBLbQvhODuoUjdaBZCGyj.jpg",
            "video": ""
          },
          {
            "numero": 62,
            "titulo": "O Verdadeiro Poder do Fracassado!",
            "imagem": "https://image.tmdb.org/t/p/w500/nM7CbPyJmZCKDITzX0n4BetFNFz.jpg",
            "video": ""
          },
          {
            "numero": 63,
            "titulo": "Bata ou Desista: As Rodadas Finais Ficam Complicadas!",
            "imagem": "https://image.tmdb.org/t/p/w500/1pmHzeVKL4SuOnczMh2YcjC9S1z.jpg",
            "video": ""
          },
          {
            "numero": 64,
            "titulo": "Motivação Zero: O Cara Com Inveja da Nuvem!",
            "imagem": "https://image.tmdb.org/t/p/w500/m7p7qrHqu81pu4Qz1fccWpc1UZU.jpg",
            "video": ""
          },
          {
            "numero": 65,
            "titulo": "Folha Dançante, Areia Contorcida",
            "imagem": "https://image.tmdb.org/t/p/w500/nicTbMlWLsDnmv4UVEaXy2RHczJ.jpg",
            "video": ""
          },
          {
            "numero": 66,
            "titulo": "O Jutsu do Sobrancelhudo: Estilo Sasuke!",
            "imagem": "https://image.tmdb.org/t/p/w500/jHzXWuSlY9RdftdDoISMVL4DNWY.jpg",
            "video": ""
          },
          {
            "numero": 67,
            "titulo": "Atrasado Para o Show, Mas Pronto Para Lutar! A Derradeira Técnica Nasce!",
            "imagem": "https://image.tmdb.org/t/p/w500/PjzvlbEtsmSPOmPCiNBEcdq4az.jpg",
            "video": ""
          },
          {
            "numero": 68,
            "titulo": "Hora Zero! A Destruição da Aldeia da Folha Começa!",
            "imagem": "https://image.tmdb.org/t/p/w500/5SpdN25fJJFPZ3bSbtAez0ajeUX.jpg",
            "video": ""
          },
          {
            "numero": 69,
            "titulo": "Aldeia em Angústia: Uma Nova Missão Nível A!",
            "imagem": "https://image.tmdb.org/t/p/w500/gwhz3ARh6dydXvhoQaUg4Z9HngU.jpg",
            "video": ""
          },
          {
            "numero": 70,
            "titulo": "O Ocioso é Posto em Ação: Chega de Preguiça!",
            "imagem": "https://image.tmdb.org/t/p/w500/5u7hNYWBTpiWHLK3UXVGBS0htRD.jpg",
            "video": ""
          },
          {
            "numero": 71,
            "titulo": "Uma Luta Incomparável: Hokage Contra Hokage!",
            "imagem": "https://image.tmdb.org/t/p/w500/1dWfcdBKLJ6w3i4Q4WWe3Fs5D34.jpg",
            "video": ""
          },
          {
            "numero": 72,
            "titulo": "Um Erro do Passado: O Rosto Revelado!",
            "imagem": "https://image.tmdb.org/t/p/w500/eLNIahjJGuslYiM8YCDdA6RZpFW.jpg",
            "video": ""
          },
          {
            "numero": 73,
            "titulo": "Técnica Secreta Proibida: Selo Ceifeiro da Morte!",
            "imagem": "https://image.tmdb.org/t/p/w500/75SJfq50RHvJACITcuTW1gizwPQ.jpg",
            "video": ""
          },
          {
            "numero": 74,
            "titulo": "Uma Verdade Surpreendente! A Identidade do Gaara Aparece!",
            "imagem": "https://image.tmdb.org/t/p/w500/fAWUNAhOqcTLDtJupdszpd4zneb.jpg",
            "video": ""
          },
          {
            "numero": 75,
            "titulo": "A Decisão de Sasuke: Pressionado ao Extremo!",
            "imagem": "https://image.tmdb.org/t/p/w500/uBikQaHuGaxqDNBUNoTdRPX3y3m.jpg",
            "video": ""
          },
          {
            "numero": 76,
            "titulo": "O Assassino da Noite Enluarada",
            "imagem": "https://image.tmdb.org/t/p/w500/oAdwnozSNsap20KT556ABAe2gZF.jpg",
            "video": ""
          },
          {
            "numero": 77,
            "titulo": "Luz Contra Escuridão: As Duas Faces de Gaara",
            "imagem": "https://image.tmdb.org/t/p/w500/jl8VxhTRTBsXpzBuJuMArsdHyIj.jpg",
            "video": ""
          },
          {
            "numero": 78,
            "titulo": "O Manual do Ninja Naruto!",
            "imagem": "https://image.tmdb.org/t/p/w500/uRMBJY7cd9kxz8MY1Dgb3T65zET.jpg",
            "video": ""
          },
          {
            "numero": 79,
            "titulo": "Além do Limite da Escuridão e Luz!",
            "imagem": "https://image.tmdb.org/t/p/w500/mMGQGrCL4JUHPucplu87TgxdcZY.jpg",
            "video": ""
          },
          {
            "numero": 80,
            "titulo": "O Terceiro Hokage, Para Sempre…!!",
            "imagem": "https://image.tmdb.org/t/p/w500/4T2KWvHoUVCManTbEAfXTe5vFyS.jpg",
            "video": ""
          },
          {
            "numero": 81,
            "titulo": "O Retorno da Névoa Matutina",
            "imagem": "https://image.tmdb.org/t/p/w500/9NKIZlWflgl93alhzEjafXtkB3V.jpg",
            "video": ""
          },
          {
            "numero": 82,
            "titulo": "Olho no Olho: Sharingan Contra Sharingan!",
            "imagem": "https://image.tmdb.org/t/p/w500/yQYU1LX82FTNYKw5xNFeS9lJqCq.jpg",
            "video": ""
          },
          {
            "numero": 83,
            "titulo": "Jiraiya: O Potencial Desastre do Naruto!",
            "imagem": "https://image.tmdb.org/t/p/w500/vLjCoS6yygk0juyNLPoExLfkHK7.jpg",
            "video": ""
          },
          {
            "numero": 84,
            "titulo": "Ruja, Chidori! Irmão Contra Irmão!",
            "imagem": "https://image.tmdb.org/t/p/w500/h9wdkqx3rNxHVpY0flxpNlGaGUA.jpg",
            "video": ""
          },
          {
            "numero": 85,
            "titulo": "Ódio Entre os Uchihas: O Último do Clã!",
            "imagem": "https://image.tmdb.org/t/p/w500/yDy6uWG5jq6hIds56uL9TWiEGEv.jpg",
            "video": ""
          },
          {
            "numero": 86,
            "titulo": "Um Novo Treinamento Começa! Eu Serei Forte!",
            "imagem": "https://image.tmdb.org/t/p/w500/NDPdK2WG0O4ymhRFcTkEqV3LBQ.jpg",
            "video": ""
          },
          {
            "numero": 87,
            "titulo": "O Treinamento Continua: Estoure o Balão D'Água!",
            "imagem": "https://image.tmdb.org/t/p/w500/f30inCurfIkDkvYlWk9XDUoq4Zr.jpg",
            "video": ""
          },
          {
            "numero": 88,
            "titulo": "Ponto Focal! A Marca da Folha!",
            "imagem": "https://image.tmdb.org/t/p/w500/662CHSkY9tHa9kl3evGKy4SAZgB.jpg",
            "video": ""
          },
          {
            "numero": 89,
            "titulo": "Uma Escolha Impossível: A Dor Dentro do Coração de Tsunade",
            "imagem": "https://image.tmdb.org/t/p/w500/nrL3BhBaWA0HZBQwwvuXiwzSJNQ.jpg",
            "video": ""
          },
          {
            "numero": 90,
            "titulo": "Imperdoável! Uma Total Falta de Respeito!",
            "imagem": "https://image.tmdb.org/t/p/w500/ccu4832dWKvWSYVbRU1jA4ntqos.jpg",
            "video": ""
          },
          {
            "numero": 91,
            "titulo": "Herança! O Colar da Morte!",
            "imagem": "https://image.tmdb.org/t/p/w500/B6RjvwU3vp7DQKlbHVyNi3rBuy.jpg",
            "video": ""
          },
          {
            "numero": 92,
            "titulo": "Uma Oferta Duvidosa! A Escolha de Tsunade!",
            "imagem": "https://image.tmdb.org/t/p/w500/mZcFxR6Htm3UguGcbcaosmA91RK.jpg",
            "video": ""
          },
          {
            "numero": 93,
            "titulo": "Interrupção... O Acordo Acabou!",
            "imagem": "https://image.tmdb.org/t/p/w500/oZhb4LW3U4YcDmsI1AlUxVOPfKA.jpg",
            "video": ""
          },
          {
            "numero": 94,
            "titulo": "Atacar! A Fúria do Rasengan!",
            "imagem": "https://image.tmdb.org/t/p/w500/x2FZCDV5WBwpNHrSzdCYbANrX4e.jpg",
            "video": ""
          },
          {
            "numero": 95,
            "titulo": "A Quinta Hokage... Apostando a Vida",
            "imagem": "https://image.tmdb.org/t/p/w500/aNzYo4VveK3YjW4NrljuUWSEvwd.jpg",
            "video": ""
          },
          {
            "numero": 96,
            "titulo": "Paralisação Completa! O Fim do Sannin!",
            "imagem": "https://image.tmdb.org/t/p/w500/8Z6b6x1dV6I5v2OvtAITdgFQNJQ.jpg",
            "video": ""
          },
          {
            "numero": 97,
            "titulo": "Sequestrado! A Aventura de Naruto nas Fontes Termais",
            "imagem": "https://image.tmdb.org/t/p/w500/8vjEeOoQQtfIEJLAfLeGunfctL7.jpg",
            "video": ""
          },
          {
            "numero": 98,
            "titulo": "O Aviso de Tsunade: Ninja Nunca Mais!",
            "imagem": "https://image.tmdb.org/t/p/w500/kIhu3CUQ9nPK4IJ0FMxOa4VD537.jpg",
            "video": ""
          },
          {
            "numero": 99,
            "titulo": "A Vontade de Fogo Ainda Queima",
            "imagem": "https://image.tmdb.org/t/p/w500/69ijZhZNdlEwjetxO9GEGLnYArI.jpg",
            "video": ""
          },
          {
            "numero": 100,
            "titulo": "Sensei e o Aluno: O Laço dos Shinobi!",
            "imagem": "https://image.tmdb.org/t/p/w500/nTFASe9GNI4DVvuKa1Fnix6lGmF.jpg",
            "video": ""
          },
          {
            "numero": 101,
            "titulo": "Você Precisa Ver! Você Precisa Conhecer! O Verdadeiro Rosto do Kakashi-Sensei!",
            "imagem": "https://image.tmdb.org/t/p/w500/4Lch0D357BnvIgR5NtbKIA0JO7S.jpg",
            "video": ""
          },
          {
            "numero": 102,
            "titulo": "Missão: Ajudar um Velho Amigo do País do Chá!",
            "imagem": "https://image.tmdb.org/t/p/w500/mN2BqQdKqHIqcij3RPvcxZkWAJi.jpg",
            "video": ""
          },
          {
            "numero": 103,
            "titulo": "A Corrida Começou! Problemas em Alto Mar!",
            "imagem": "https://image.tmdb.org/t/p/w500/kCK9SQVYgzBCS6TZDrv47HouSvB.jpg",
            "video": ""
          },
          {
            "numero": 104,
            "titulo": "Corre, Idate, Corre... A Ilha Nagi o Aguarda!",
            "imagem": "https://image.tmdb.org/t/p/w500/iwmKsev6KRn4QoD3VhTxg0FLloi.jpg",
            "video": ""
          }
        ]
      },
      {
        "numero": 3,
        "nome": "Temporada 3",
        "episodios": [
          {
            "numero": 105,
            "titulo": "Uma Batalha Feroz do Trovão Retumbante!",
            "imagem": "https://image.tmdb.org/t/p/w500/qLH9n70keTIMlFzEwWALNvQpNLj.jpg",
            "video": ""
          },
          {
            "numero": 106,
            "titulo": "O Último Arranco: O Ato Final de Desespero",
            "imagem": "https://image.tmdb.org/t/p/w500/3XFliAC7edd2ELsMNuRiIjo797t.jpg",
            "video": ""
          },
          {
            "numero": 107,
            "titulo": "A Batalha Começa: Naruto Contra Sasuke!",
            "imagem": "https://image.tmdb.org/t/p/w500/aWKGkL8qvgi4l36L65fYWZwYPbL.jpg",
            "video": ""
          },
          {
            "numero": 108,
            "titulo": "Rivais Amargos e Laços Desfeitos",
            "imagem": "https://image.tmdb.org/t/p/w500/deWKmy9pCyEvHbqEHBqoE1cxnBy.jpg",
            "video": ""
          },
          {
            "numero": 109,
            "titulo": "Convite da Vila do Som",
            "imagem": "https://image.tmdb.org/t/p/w500/4Au7ez6rMrsesmGciFczzRpfrAD.jpg",
            "video": ""
          },
          {
            "numero": 110,
            "titulo": "Formada a Equipe de Resgate do Sasuke!",
            "imagem": "https://image.tmdb.org/t/p/w500/76reSjhya7j17HBFORfuDB4XrWt.jpg",
            "video": ""
          },
          {
            "numero": 111,
            "titulo": "Som Contra Folha",
            "imagem": "https://image.tmdb.org/t/p/w500/noFI1tY7U3oXWgw6FqzJENs3w2E.jpg",
            "video": ""
          },
          {
            "numero": 112,
            "titulo": "Motim na Equipe: A União se Defaz!",
            "imagem": "https://image.tmdb.org/t/p/w500/cIYtMft4BDUeDnjKL0yC8AoOlOD.jpg",
            "video": ""
          },
          {
            "numero": 113,
            "titulo": "Força Total! Chouji, Arrasa!",
            "imagem": "https://image.tmdb.org/t/p/w500/sEtJZZX0jsrDweR7liZfxl0sxTS.jpg",
            "video": ""
          },
          {
            "numero": 114,
            "titulo": "Adeus Velho Amigo...! Eu Sempre Acreditarei em Você!",
            "imagem": "https://image.tmdb.org/t/p/w500/rduRuso94I3ZDYNbX3ucChphEsO.jpg",
            "video": ""
          },
          {
            "numero": 115,
            "titulo": "Seu Oponente Sou Eu!",
            "imagem": "https://image.tmdb.org/t/p/w500/dwOcyIkVtrycLU6Sb619yCbBoOe.jpg",
            "video": ""
          },
          {
            "numero": 116,
            "titulo": "360 Graus de Visão: O Ponto Cego do Byakugan!",
            "imagem": "https://image.tmdb.org/t/p/w500/uWMwErK6GDfHsOz0EBCLpqAgSXx.jpg",
            "video": ""
          },
          {
            "numero": 117,
            "titulo": "Perder Não é Uma Opção!",
            "imagem": "https://image.tmdb.org/t/p/w500/lefnFzgM4ILXppX3ip4qciwhebz.jpg",
            "video": ""
          },
          {
            "numero": 118,
            "titulo": "O Hospedeiro Chega Tarde Demais!",
            "imagem": "https://image.tmdb.org/t/p/w500/bbnuYF2EAZ2CW4dwVYCzhI6U1c4.jpg",
            "video": ""
          },
          {
            "numero": 119,
            "titulo": "Erro de Cálculo: Um Novo Inimigo Aparece!",
            "imagem": "https://image.tmdb.org/t/p/w500/5jmFFx0jNDuPwDMaPISgOGginVv.jpg",
            "video": ""
          },
          {
            "numero": 120,
            "titulo": "Rugidos e Uivos! A Derradeira Equipe de Lutadores",
            "imagem": "https://image.tmdb.org/t/p/w500/7yJ0zokKrt05FrYC0vI3s1WVGGb.jpg",
            "video": ""
          },
          {
            "numero": 121,
            "titulo": "A Batalha de Cada Um",
            "imagem": "https://image.tmdb.org/t/p/w500/lDmc1uDZWUCi429mVpWI1nhROt5.jpg",
            "video": ""
          },
          {
            "numero": 122,
            "titulo": "A Distração: O Retorno de Shikamaru!",
            "imagem": "https://image.tmdb.org/t/p/w500/cBEgDZ27aTWlNXAaBIG0RQYlLUf.jpg",
            "video": ""
          },
          {
            "numero": 123,
            "titulo": "O Demônio Bonitão da Aldeia da Folha!",
            "imagem": "https://image.tmdb.org/t/p/w500/bWxwpffChY5ZT5afoYqat5EpvUd.jpg",
            "video": ""
          },
          {
            "numero": 124,
            "titulo": "Possuído Pela Besta",
            "imagem": "https://image.tmdb.org/t/p/w500/vFmR0felFFCe3JwQhxKCQ6JnuO8.jpg",
            "video": ""
          },
          {
            "numero": 125,
            "titulo": "Os Shinobi da Areia: Aliados da Folha",
            "imagem": "https://image.tmdb.org/t/p/w500/hEeWtOsNcottNiwryPcFO7lGcWP.jpg",
            "video": ""
          },
          {
            "numero": 126,
            "titulo": "A Luta Final: Gaara Contra Kimimaro",
            "imagem": "https://image.tmdb.org/t/p/w500/9ltXv5gSIDHXLlujMLVS7D80dzt.jpg",
            "video": ""
          },
          {
            "numero": 127,
            "titulo": "Um Golpe Vingativo! A Dança da Samambaia!",
            "imagem": "https://image.tmdb.org/t/p/w500/gXEG7HeA78fEm9wywCuGZ2Lr26v.jpg",
            "video": ""
          },
          {
            "numero": 128,
            "titulo": "Um Grito Para Ouvidos Surdos",
            "imagem": "https://image.tmdb.org/t/p/w500/dY3C4b3AMo1SLwBOZ6WE1hvwauq.jpg",
            "video": ""
          },
          {
            "numero": 129,
            "titulo": "Irmãos: Distanciamento Entre os Uchiha",
            "imagem": "https://image.tmdb.org/t/p/w500/bFGEd2uCVv6EAeY50rugk5WCq3j.jpg",
            "video": ""
          },
          {
            "numero": 130,
            "titulo": "Pai e Filho, o Emblema Partido",
            "imagem": "https://image.tmdb.org/t/p/w500/4UemzF9CRd42xGxe15P5MG5S0V4.jpg",
            "video": ""
          },
          {
            "numero": 131,
            "titulo": "Os Segredos do Mangekyo Sharingan",
            "imagem": "https://image.tmdb.org/t/p/w500/mp271d0AktbFa6BSHakOqsEzLUf.jpg",
            "video": ""
          },
          {
            "numero": 132,
            "titulo": "Por Um Amigo",
            "imagem": "https://image.tmdb.org/t/p/w500/6bZkRbQk7Dq8WZ81YasP0ur6Xqv.jpg",
            "video": ""
          },
          {
            "numero": 133,
            "titulo": "Apelo de um Amigo",
            "imagem": "https://image.tmdb.org/t/p/w500/p6ZsYVZsVTbghbkpf5ndtpRkRd4.jpg",
            "video": ""
          },
          {
            "numero": 134,
            "titulo": "O Fim das Lágrimas",
            "imagem": "https://image.tmdb.org/t/p/w500/ciJwrFb0SuX6Zw6np3yJCBW1CfC.jpg",
            "video": ""
          },
          {
            "numero": 135,
            "titulo": "A Promessa que Não Pode Ser Cumprida",
            "imagem": "https://image.tmdb.org/t/p/w500/wBwkuRJJXvJiGexztBeQTWXI3MT.jpg",
            "video": ""
          },
          {
            "numero": 136,
            "titulo": "Disfarce Total!? Uma Super Missão Nível S!",
            "imagem": "https://image.tmdb.org/t/p/w500/9BQKuRD5HNCwf6mThhroLIkj7Pa.jpg",
            "video": ""
          },
          {
            "numero": 137,
            "titulo": "Uma Cidade de Bandidos! A Sombra do Clã Fuuma",
            "imagem": "https://image.tmdb.org/t/p/w500/awNZtoHTLdxLq16WeGaAZmsohDv.jpg",
            "video": ""
          },
          {
            "numero": 138,
            "titulo": "Traição Inocente, e um Apelo Fugaz!",
            "imagem": "https://image.tmdb.org/t/p/w500/anclOWkAWq5Off11DBMJkOWmsyo.jpg",
            "video": ""
          },
          {
            "numero": 139,
            "titulo": "Puro Terror! A Casa de Orochimaru",
            "imagem": "https://image.tmdb.org/t/p/w500/o9LIF180XyVvdJRNPChWEmLiwgj.jpg",
            "video": ""
          },
          {
            "numero": 140,
            "titulo": "Duas Batidas do Coração: A Armadilha de Kabuto",
            "imagem": "https://image.tmdb.org/t/p/w500/hdtctR7XxSVho8VkwjvnNXXukYV.jpg",
            "video": ""
          },
          {
            "numero": 141,
            "titulo": "A Determinação de Sakura!",
            "imagem": "https://image.tmdb.org/t/p/w500/36to5pVssCLhADHG2wTnBXUYdaX.jpg",
            "video": ""
          },
          {
            "numero": 142,
            "titulo": "Os Três Vilões da Prisão de Segurança Máxima",
            "imagem": "https://image.tmdb.org/t/p/w500/oMME0r4ehfmbWWS1gFQYDAKbZMQ.jpg",
            "video": ""
          },
          {
            "numero": 143,
            "titulo": "Ton Ton! Eu Estou Contando com Você!",
            "imagem": "https://image.tmdb.org/t/p/w500/t5mCDarI0f3chW65m3QJdQPbvQr.jpg",
            "video": ""
          },
          {
            "numero": 144,
            "titulo": "Uma Nova Equipe! Duas Pessoas e Um Cachorro?!",
            "imagem": "https://image.tmdb.org/t/p/w500/c7yvtNmjlUIFyFRVHj9TmBhD5pl.jpg",
            "video": ""
          },
          {
            "numero": 145,
            "titulo": "Uma Nova Formação: Ino-Shika-Cho!",
            "imagem": "https://image.tmdb.org/t/p/w500/yr1NaDoGsodxVkcR2k3PbUR5VEJ.jpg",
            "video": ""
          },
          {
            "numero": 146,
            "titulo": "A Sombra de Orochimaru",
            "imagem": "https://image.tmdb.org/t/p/w500/3z1xmsZa7QVvxKMqBeZxqYmFw7G.jpg",
            "video": ""
          },
          {
            "numero": 147,
            "titulo": "Um Confronto do Destino: Você Não Pode me Vencer!",
            "imagem": "https://image.tmdb.org/t/p/w500/a87SCXNuerDAgX4h1SAjCpulBfw.jpg",
            "video": ""
          },
          {
            "numero": 148,
            "titulo": "A Busca Pelo Raro Besouro Bikochu",
            "imagem": "https://image.tmdb.org/t/p/w500/qJ8PcKUslwONCYBVkGu9tM5hWb0.jpg",
            "video": ""
          },
          {
            "numero": 149,
            "titulo": "Qual a Diferença? Todos os Insetos Não São Parecidos?",
            "imagem": "https://image.tmdb.org/t/p/w500/taNxWYX5dbjlAPTSmT5FKAL2B8T.jpg",
            "video": ""
          },
          {
            "numero": 150,
            "titulo": "Uma Batalha de Insetos! Engane e Será Enganado!",
            "imagem": "https://image.tmdb.org/t/p/w500/yyHe6S6nzDiMtA5DcjklZKOYu2U.jpg",
            "video": ""
          },
          {
            "numero": 151,
            "titulo": "Queime Byakugan! Esse É Meu Jeito Ninja de Ser!!",
            "imagem": "https://image.tmdb.org/t/p/w500/fII2iLrhTNetZ2HZMnQUqlRkhQC.jpg",
            "video": ""
          },
          {
            "numero": 152,
            "titulo": "Marcha Fúnebre Para os Vivos!",
            "imagem": "https://image.tmdb.org/t/p/w500/c5gaPkbAb75SkihnVXwHJnBHs1P.jpg",
            "video": ""
          },
          {
            "numero": 153,
            "titulo": "Uma Lição Aprendida! O Punho de Ferro do Amor!",
            "imagem": "https://image.tmdb.org/t/p/w500/tFAOe7TMJ5AJvVpaYLkVCf6JVCN.jpg",
            "video": ""
          },
          {
            "numero": 154,
            "titulo": "O Inimigo do Byakugan",
            "imagem": "https://image.tmdb.org/t/p/w500/pNP36uwLFoDXsReUGPxvduWrYPg.jpg",
            "video": ""
          },
          {
            "numero": 155,
            "titulo": "As Sinistras Nuvens Negras",
            "imagem": "https://image.tmdb.org/t/p/w500/6T6Q4eyxHw7Nq6DRG8LbXtTxDHY.jpg",
            "video": ""
          },
          {
            "numero": 156,
            "titulo": "O Contra-Ataque de Raiga",
            "imagem": "https://image.tmdb.org/t/p/w500/vyzQGfQLiwVJpbLxGyedDqHSuLZ.jpg",
            "video": ""
          },
          {
            "numero": 157,
            "titulo": "Corra! O Curry da Vida",
            "imagem": "https://image.tmdb.org/t/p/w500/xjCjJS61f8dcFwKN5zusG0Ql8ks.jpg",
            "video": ""
          },
          {
            "numero": 158,
            "titulo": "Siga-me! O Grande Desafio de Sobrevivência",
            "imagem": "https://image.tmdb.org/t/p/w500/McWhXhmdppXYeeMYqAEI6iuEJr.jpg",
            "video": ""
          }
        ]
      },
      {
        "numero": 4,
        "nome": "Temporada 4",
        "episodios": [
          {
            "numero": 159,
            "titulo": "O Caçador de Recompensas do Deserto",
            "imagem": "https://image.tmdb.org/t/p/w500/4eyB48fKpS5xxU6phL9grA1Gq7z.jpg",
            "video": ""
          },
          {
            "numero": 160,
            "titulo": "Caçar ou ser Caçado? Decisão no Templo O.K",
            "imagem": "https://image.tmdb.org/t/p/w500/nlCkj92nHRFhMiayYhCo83UaOfE.jpg",
            "video": ""
          },
          {
            "numero": 161,
            "titulo": "O Aparecimento dos Estranhos Visitantes",
            "imagem": "https://image.tmdb.org/t/p/w500/kih4y4rewdCzT7YrQQXQv0mhVg2.jpg",
            "video": ""
          },
          {
            "numero": 162,
            "titulo": "O Guerreiro Amaldiçoado",
            "imagem": "https://image.tmdb.org/t/p/w500/zwzVYa79q3anPgUleMIqaB67ZXm.jpg",
            "video": ""
          },
          {
            "numero": 163,
            "titulo": "O Plano do Tático",
            "imagem": "https://image.tmdb.org/t/p/w500/m1ac4AWGOTYk24l9qL6YbcMJHsR.jpg",
            "video": ""
          },
          {
            "numero": 164,
            "titulo": "Tarde Demais Para Ajudar",
            "imagem": "https://image.tmdb.org/t/p/w500/a0XX1iGF3YOn3ERp2tgBtyOxDsU.jpg",
            "video": ""
          },
          {
            "numero": 165,
            "titulo": "A Morte de Naruto",
            "imagem": "https://image.tmdb.org/t/p/w500/9p7o3ClYFdkvSvJe69Y2f2ijhbf.jpg",
            "video": ""
          },
          {
            "numero": 166,
            "titulo": "Quando o Tempo Para",
            "imagem": "https://image.tmdb.org/t/p/w500/uzhsWWJtgsJLSBjeEpciDsCPLfd.jpg",
            "video": ""
          },
          {
            "numero": 167,
            "titulo": "Quando as Garças Batem as Asas",
            "imagem": "https://image.tmdb.org/t/p/w500/ArO8am4TmgfgOKk0SMCycipzOJp.jpg",
            "video": ""
          },
          {
            "numero": 168,
            "titulo": "Misturem, Amassem e Ferva! Cozinhe Panela de Cobre! Cozinhe!",
            "imagem": "https://image.tmdb.org/t/p/w500/6fxFi7xHY1xziH8mn6qEIVKBxYT.jpg",
            "video": ""
          },
          {
            "numero": 169,
            "titulo": "Lembranças: A Página Perdida",
            "imagem": "https://image.tmdb.org/t/p/w500/zCMgW6iChSW0cprGPQ5KLJdXDq3.jpg",
            "video": ""
          },
          {
            "numero": 170,
            "titulo": "A Porta Fechada",
            "imagem": "https://image.tmdb.org/t/p/w500/kVoxlcmHkYTsMrxU62iP51tQFD1.jpg",
            "video": ""
          },
          {
            "numero": 171,
            "titulo": "Infiltração: A Armadilha",
            "imagem": "https://image.tmdb.org/t/p/w500/phW1EEEqnNm2Mwgw3S7jmZKW0eJ.jpg",
            "video": ""
          },
          {
            "numero": 172,
            "titulo": "Desespero: Um Coração Partido",
            "imagem": "https://image.tmdb.org/t/p/w500/eTWhDyyBX1LDUJvBeqXjDFyxwAk.jpg",
            "video": ""
          },
          {
            "numero": 173,
            "titulo": "Batalha no Mar: O Poder Liberado!",
            "imagem": "https://image.tmdb.org/t/p/w500/A8XSCajaYH6TaZcnxioVLekGwz1.jpg",
            "video": ""
          },
          {
            "numero": 174,
            "titulo": "Impossível! A Arte Ninja da Celebridade: Jutsu Estilo Dinheiro!",
            "imagem": "https://image.tmdb.org/t/p/w500/9DZhX6WYqv04XXejrIgI5kdMLqP.jpg",
            "video": ""
          },
          {
            "numero": 175,
            "titulo": "A Caça ao Tesouro Começa!",
            "imagem": "https://image.tmdb.org/t/p/w500/30JNXnJXUaHxj1cJ1HlkO9j59Wt.jpg",
            "video": ""
          },
          {
            "numero": 176,
            "titulo": "Corra, Esquive-se em Zigue-Zague! Caçar ou Ser Caçado!",
            "imagem": "https://image.tmdb.org/t/p/w500/swPkgtu7lSjTPVoEMqi2DdmNV7d.jpg",
            "video": ""
          },
          {
            "numero": 177,
            "titulo": "Por Favor, Senhor Carteiro!",
            "imagem": "https://image.tmdb.org/t/p/w500/mxnn7sAutvRHfvo1uXuNKIBRkTN.jpg",
            "video": ""
          },
          {
            "numero": 178,
            "titulo": "Encontro! O Menino Com o Nome de Estrela",
            "imagem": "https://image.tmdb.org/t/p/w500/xio6mHf11NsPWetfLZjcsstI5w5.jpg",
            "video": ""
          },
          {
            "numero": 179,
            "titulo": "A Inesquecível Canção de Ninar",
            "imagem": "https://image.tmdb.org/t/p/w500/xWsmZRQ30IoKyibDmbuCDti5b3a.jpg",
            "video": ""
          },
          {
            "numero": 180,
            "titulo": "Jutsu Oculto! O Preço da Arte Ninja: Kujaku",
            "imagem": "https://image.tmdb.org/t/p/w500/yAaaWZPbXgDe2cUbZSa1CwaUJ4d.jpg",
            "video": ""
          },
          {
            "numero": 181,
            "titulo": "Hoshikage: A Verdade Enterrada",
            "imagem": "https://image.tmdb.org/t/p/w500/3DUyh6B8h0ulximMoNYVVbOgHso.jpg",
            "video": ""
          },
          {
            "numero": 182,
            "titulo": "Reencontro: O Tempo Restante",
            "imagem": "https://image.tmdb.org/t/p/w500/4sse68nsLIVmzxQ14R47uXOwYHI.jpg",
            "video": ""
          },
          {
            "numero": 183,
            "titulo": "A Estrela Radiante",
            "imagem": "https://image.tmdb.org/t/p/w500/u8y6cGcLOFXm18dTDfYVU9KDeAA.jpg",
            "video": ""
          },
          {
            "numero": 184,
            "titulo": "O Longo Dia de Kiba",
            "imagem": "https://image.tmdb.org/t/p/w500/o9qWgJarhVSBq90n9qRPkKkhgBl.jpg",
            "video": ""
          },
          {
            "numero": 185,
            "titulo": "A Lenda da Aldeia da Folha: O Onbaa!",
            "imagem": "https://image.tmdb.org/t/p/w500/falgRH1JEkzqUlCmyQvRqpurDfz.jpg",
            "video": ""
          },
          {
            "numero": 186,
            "titulo": "O Risonho Shino",
            "imagem": "https://image.tmdb.org/t/p/w500/pWQyrK6m43yuAkRuAmteetFCd96.jpg",
            "video": ""
          },
          {
            "numero": 187,
            "titulo": "Aberto Para Negócio! O Serviço de Mudanças da Aldeia da Folha",
            "imagem": "https://image.tmdb.org/t/p/w500/57mJUGub0jWOiQQBqXv1NOngOiA.jpg",
            "video": ""
          },
          {
            "numero": 188,
            "titulo": "O Mistério dos Mercadores Perseguidos",
            "imagem": "https://image.tmdb.org/t/p/w500/eVegTnMoPrnmovV0JmadWZspVXP.jpg",
            "video": ""
          },
          {
            "numero": 189,
            "titulo": "Um Ilimitado Carregamento de Armas Ninjas",
            "imagem": "https://image.tmdb.org/t/p/w500/cTsWrNuP5pIPqa7JCyIllKKaavZ.jpg",
            "video": ""
          },
          {
            "numero": 190,
            "titulo": "O Byakugan Vê o Ponto Cego!",
            "imagem": "https://image.tmdb.org/t/p/w500/qawrgJnKh69LBacqaW8gPYGE6bD.jpg",
            "video": ""
          },
          {
            "numero": 191,
            "titulo": "Previsão: Morte! Céu Nublado Com Chance de Sol!!",
            "imagem": "https://image.tmdb.org/t/p/w500/pXmq2hsmmA0vfDK14WYZ5l9Oto7.jpg",
            "video": ""
          },
          {
            "numero": 192,
            "titulo": "Ino Grita! O Paraíso da Gordura!",
            "imagem": "https://image.tmdb.org/t/p/w500/hUEXqxtq5VsJgcii0XrL8WNFyAY.jpg",
            "video": ""
          },
          {
            "numero": 193,
            "titulo": "O Desafio Dojo Viva! A Juventude tem Tudo a Ver com Paixão!",
            "imagem": "https://image.tmdb.org/t/p/w500/cTIK5mvqkzTcrfGlZGEt1LHtNSg.jpg",
            "video": ""
          },
          {
            "numero": 194,
            "titulo": "A Misteriosa Maldição do Castelo Mal Assombrado",
            "imagem": "https://image.tmdb.org/t/p/w500/4KTFPHPatnIPPCXQOGCKCbOMjlH.jpg",
            "video": ""
          },
          {
            "numero": 195,
            "titulo": "A 3ª Super-Besta",
            "imagem": "https://image.tmdb.org/t/p/w500/yYqwvpFNqROZmEPF5vkySSK0GTo.jpg",
            "video": ""
          },
          {
            "numero": 196,
            "titulo": "Confrontação de Sangue Quente: Aluno Contra Sensei",
            "imagem": "https://image.tmdb.org/t/p/w500/4SrjLb1M6xDavB04hRfDobh3Mth.jpg",
            "video": ""
          },
          {
            "numero": 197,
            "titulo": "Crise: A Reunião dos 11 da Folha!",
            "imagem": "https://image.tmdb.org/t/p/w500/pguFiVY5qFjLiK1ExMVmrccKQTX.jpg",
            "video": ""
          },
          {
            "numero": 198,
            "titulo": "Os ANBU Desistem? As Lembranças de Naruto",
            "imagem": "https://image.tmdb.org/t/p/w500/1joFaRCsWU0GEaacU2LGvfqYo33.jpg",
            "video": ""
          },
          {
            "numero": 199,
            "titulo": "O Erro do Alvo",
            "imagem": "https://image.tmdb.org/t/p/w500/2Uc0maqAW95CJuXUuVYJCngbxz6.jpg",
            "video": ""
          },
          {
            "numero": 200,
            "titulo": "O Ajudante Poderoso",
            "imagem": "https://image.tmdb.org/t/p/w500/3U8fFBDxJCgSh4b5XClwgTwLuh7.jpg",
            "video": ""
          },
          {
            "numero": 201,
            "titulo": "Múltiplas Armadilhas! A Contagem Regressiva Para a Destruição",
            "imagem": "https://image.tmdb.org/t/p/w500/5a0SfwehwLZpueYDlkAxzeRFXD9.jpg",
            "video": ""
          },
          {
            "numero": 202,
            "titulo": "As 5 Melhores Batalhas Ninja!",
            "imagem": "https://image.tmdb.org/t/p/w500/mqz3wIcrii7Q79HmFh4bgSYEyaB.jpg",
            "video": ""
          },
          {
            "numero": 203,
            "titulo": "A Decisão de Kurenai: Equipe 8 Dispensada",
            "imagem": "https://image.tmdb.org/t/p/w500/dthYnJDpKWxHP4JAl3cqbAez8k5.jpg",
            "video": ""
          },
          {
            "numero": 204,
            "titulo": "O Poder Selado de Yakumo",
            "imagem": "https://image.tmdb.org/t/p/w500/kq4YyWWFfCb1lz7Vlox7cLCB9Tg.jpg",
            "video": ""
          },
          {
            "numero": 205,
            "titulo": "Missão Super-Secreta de Kurenai: A Promessa Com o Terceiro...",
            "imagem": "https://image.tmdb.org/t/p/w500/fCJYKkiZCjajVyjcef2WDTwO5u.jpg",
            "video": ""
          },
          {
            "numero": 206,
            "titulo": "Genjutsu ou Realidade?",
            "imagem": "https://image.tmdb.org/t/p/w500/3SutLagw2vltwOJGZZzbyr6K0h6.jpg",
            "video": ""
          },
          {
            "numero": 207,
            "titulo": "A Habilidade Supostamente Selada",
            "imagem": "https://image.tmdb.org/t/p/w500/eR1mxTZdpdCIEVKpxPK5L5L4rjP.jpg",
            "video": ""
          },
          {
            "numero": 208,
            "titulo": "O Peso do Artefato Premiado!",
            "imagem": "https://image.tmdb.org/t/p/w500/8Rhiju1PnksVdclr5pT81v0iHZ8.jpg",
            "video": ""
          },
          {
            "numero": 209,
            "titulo": "O Inimigo: Ninja Renegado",
            "imagem": "https://image.tmdb.org/t/p/w500/sNe7jsPZOQQ5NMj2QZy78l7AN4u.jpg",
            "video": ""
          },
          {
            "numero": 210,
            "titulo": "A Desconcertante Floresta",
            "imagem": "https://image.tmdb.org/t/p/w500/6Wla1YK3UkzReV03qHvn2L78q8N.jpg",
            "video": ""
          },
          {
            "numero": 211,
            "titulo": "Recordações das Chamas",
            "imagem": "https://image.tmdb.org/t/p/w500/lX3f7IXDoklEQK8znodJ0EIo4K2.jpg",
            "video": ""
          },
          {
            "numero": 212,
            "titulo": "Para Cada Um Seu Próprio Caminho",
            "imagem": "https://image.tmdb.org/t/p/w500/tKOLDjaoelRE2oPKBZOjg2aPk7n.jpg",
            "video": ""
          },
          {
            "numero": 213,
            "titulo": "Memórias Desaparecidas",
            "imagem": "https://image.tmdb.org/t/p/w500/iuuMJpCC450j7GJd5zaF8h5c7TV.jpg",
            "video": ""
          },
          {
            "numero": 214,
            "titulo": "Voltando à Realidade",
            "imagem": "https://image.tmdb.org/t/p/w500/cObBXJ6VF7aADPUi2HwSTrD7iaK.jpg",
            "video": ""
          },
          {
            "numero": 215,
            "titulo": "Um Passado a Ser Apagado",
            "imagem": "https://image.tmdb.org/t/p/w500/cavW847bZp1KgEXrXHeChYW6OOH.jpg",
            "video": ""
          },
          {
            "numero": 216,
            "titulo": "Shukaku é o Alvo",
            "imagem": "https://image.tmdb.org/t/p/w500/sEautcEwXpAMABpDD2MaeOqKhpE.jpg",
            "video": ""
          },
          {
            "numero": 217,
            "titulo": "A Aliança da Areia Com os Shinobis da Folha",
            "imagem": "https://image.tmdb.org/t/p/w500/pKDsHukixNHNxN3NnYoqQlt6t0P.jpg",
            "video": ""
          },
          {
            "numero": 218,
            "titulo": "Areia Selada: O Contra-Ataque!",
            "imagem": "https://image.tmdb.org/t/p/w500/anXB48uvc0AjlOVGmFbEyDZwM3E.jpg",
            "video": ""
          },
          {
            "numero": 219,
            "titulo": "A Derradeira Arma Renasce",
            "imagem": "https://image.tmdb.org/t/p/w500/hxbvC3AsHTKVGxvqwrHEqpWT48r.jpg",
            "video": ""
          },
          {
            "numero": 220,
            "titulo": "A Partida",
            "imagem": "https://image.tmdb.org/t/p/w500/kErbglX2IHAESEWHqEDdAmMcELU.jpg",
            "video": ""
          }
        ]
      }
    ]
  }
];
