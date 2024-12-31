interface Props {
  word: string;
}

export const getAudio = ({ word }: Props) => {
  return AUDIOS.find((item) => item.word === word.toLocaleLowerCase());
};

// 135

export const AUDIOS = [
  {
    word: "bwé",
    audio: "/audios/bwé.mp3",
  },
  {
    word: "zungueiro",
    audio: "/audios/zungueiro.mp3",
  },
  {
    word: "peixe seco",
    audio: "/audios/peixe_seco.mp3",
  },
  {
    word: "entalar",
    audio: "/audios/entalar.mp3",
  },
  {
    word: "ngombelar",
    audio: "/audios/ngombelar.mp3",
  },
  {
    word: "kafriki",
    audio: "/audios/kafriki.mp3",
  },
  {
    word: "kimbundo",
    audio: "/audios/kimbundo.mp3",
  },
  {
    word: "maka",
    audio: "/audios/maka.mp3",
  },
  {
    word: "dikulo",
    audio: "/audios/dikulo.mp3",
  },
  {
    word: "makongo",
    audio: "/audios/makongo.mp3",
  },
  {
    word: "kandengue",
    audio: "/audios/kandengue.mp3",
  },
  {
    word: "cacimbo",
    audio: "/audios/cacimbo.mp3",
  },
  {
    word: "mwangolé",
    audio: "/audios/mwangolé.mp3",
  },
  {
    word: "jinguba",
    audio: "/audios/jinguba.mp3",
  },
  {
    word: "kitandeira",
    audio: "/audios/kitandeira.mp3",
  },
  {
    word: "banga",
    audio: "/audios/banga.mp3",
  },
  {
    word: "kota",
    audio: "/audios/kota.mp3",
  },
  {
    word: "coroa",
    audio: "/audios/coroa.mp3",
  },
  {
    word: "arraso",
    audio: "/audios/arraso.mp3",
  },
  {
    word: "kandongueiro",
    audio: "/audios/kandongueiro.mp3",
  },
  {
    word: "mucubal",
    audio: "/audios/mucubal.mp3",
  },
  {
    word: "kizomba",
    audio: "/audios/kizomba.mp3",
  },
  {
    word: "mboa",
    audio: "/audios/mboa.mp3",
  },
  {
    word: "kuia",
    audio: "/audios/kuia.mp3",
  },
  {
    word: "kuduro",
    audio: "/audios/kuduro.mp3",
  },
  {
    word: "nzinga mbandi",
    audio: "/audios/nzinga_mbandi.mp3",
  },
  {
    word: "banda",
    audio: "/audios/banda.mp3",
  },
  {
    word: "baju",
    audio: "/audios/baju.mp3",
  },
  {
    word: "bilingue",
    audio: "/audios/bilingue.mp3",
  },
  {
    word: "bilingueiro",
    audio: "/audios/bilingueiro.mp3",
  },
  {
    word: "bajulador",
    audio: "/audios/bajulador.mp3",
  },
  {
    word: "bajular",
    audio: "/audios/bajular.mp3",
  },
  // {
  //   word: "bajulação",
  //   audio: "/audios/bajulação.mp3",
  // },
  // {
  //   word: "beka",
  //   audio: "/audios/beka.mp3",
  // },
  // {
  //   word: "cobele",
  //   audio: "/audios/cobele.mp3",
  // },
  // {
  //   word: "trezó",
  //   audio: "/audios/trezó.mp3",
  // },
  // {
  //   word: "belera",
  //   audio: "/audios/belera.mp3",
  // },
  // {
  //   word: "kubeli",
  //   audio: "/audios/kubeli.mp3",
  // },
  // {
  //   word: "estar de molho",
  //   audio: "/audios/estar de molho.mp3",
  // },
  // {
  //   word: "talhar",
  //   audio: "/audios/talhar.mp3",
  // },
  // {
  //   word: "talha",
  //   audio: "/audios/talha.mp3",
  // },
  // {
  //   word: "talho",
  //   audio: "/audios/talho.mp3",
  // },
  // {
  //   word: "mbica",
  //   audio: "/audios/mbica.mp3",
  // },
  // {
  //   word: "ficar no show",
  //   audio: "/audios/ficar no show.mp3",
  // },
  // {
  //   word: "diministria",
  //   audio: "/audios/diministria.mp3",
  // },
  // {
  //   word: "wowo",
  //   audio: "/audios/wowo.mp3",
  // },
  // {
  //   word: "bandula",
  //   audio: "/audios/bandula.mp3",
  // },
  // {
  //   word: "gueto",
  //   audio: "/audios/gueto.mp3",
  // },
  // {
  //   word: "guetão",
  //   audio: "/audios/guetão.mp3",
  // },
  // {
  //   word: "kaluanda",
  //   audio: "/audios/kaluanda.mp3",
  // },
  // {
  //   word: "kukinar",
  //   audio: "/audios/kukinar.mp3",
  // },
  // {
  //   word: "kinar",
  //   audio: "/audios/kinar.mp3",
  // },
  // {
  //   word: "kino",
  //   audio: "/audios/kino.mp3",
  // },
  // {
  //   word: "baúca",
  //   audio: "/audios/baúca.mp3",
  // },
  // {
  //   word: "origon",
  //   audio: "/audios/origon.mp3",
  // },
  // {
  //   word: "gato",
  //   audio: "/audios/gato.mp3",
  // },
  // {
  //   word: "tchilo",
  //   audio: "/audios/tchilo.mp3",
  // },
  // {
  //   word: "apupu",
  //   audio: "/audios/apupu.mp3",
  // },
  // {
  //   word: "aputaro",
  //   audio: "/audios/aputaro.mp3",
  // },
  // {
  //   word: "aputarado",
  //   audio: "/audios/aputarado.mp3",
  // },
  // {
  //   word: "estala",
  //   audio: "/audios/estala.mp3",
  // },
  // {
  //   word: "ngombidi",
  //   audio: "/audios/ngombidi.mp3",
  // },
  // {
  //   word: "kamba",
  //   audio: "/audios/kamba.mp3",
  // },
  // {
  //   word: "ngonguenha",
  //   audio: "/audios/ngonguenha.mp3",
  // },
  // {
  //   word: "musseque",
  //   audio: "/audios/musseque.mp3",
  // },
  // {
  //   word: "kilera",
  //   audio: "/audios/kilera.mp3",
  // },
  // {
  //   word: "contenção",
  //   audio: "/audios/contenção.mp3",
  // },
  // {
  //   word: "kilapi",
  //   audio: "/audios/kilapi.mp3",
  // },
  // {
  //   word: "matumbo",
  //   audio: "/audios/matumbo.mp3",
  // },
  // {
  //   word: "kinguila",
  //   audio: "/audios/kinguila.mp3",
  // },
  // {
  //   word: "marimbondo",
  //   audio: "/audios/marimbondo.mp3",
  // },
  // {
  //   word: "mil",
  //   audio: "/audios/mil.mp3",
  // },
  // {
  //   word: "debanho",
  //   audio: "/audios/debanho.mp3",
  // },
  // {
  //   word: "pia",
  //   audio: "/audios/pia.mp3",
  // },
  // {
  //   word: "raspagem",
  //   audio: "/audios/raspagem.mp3",
  // },
  // {
  //   word: "pungo",
  //   audio: "/audios/pungo.mp3",
  // },
  // {
  //   word: "caso",
  //   audio: "/audios/caso.mp3",
  // },
  // {
  //   word: "kuzú",
  //   audio: "/audios/kuzú.mp3",
  // },
  // {
  //   word: "cabular",
  //   audio: "/audios/cabular.mp3",
  // },
  // {
  //   word: "lembido",
  //   audio: "/audios/lembido.mp3",
  // },
  // {
  //   word: "kassumuna",
  //   audio: "/audios/kassumuna.mp3",
  // },
  // {
  //   word: "xuxar",
  //   audio: "/audios/xuxar.mp3",
  // },
  // {
  //   word: "muxima",
  //   audio: "/audios/muxima.mp3",
  // },
  // {
  //   word: "tchuna",
  //   audio: "/audios/tchuna.mp3",
  // },
  // {
  //   word: "nzambi",
  //   audio: "/audios/nzambi.mp3",
  // },
  // {
  //   word: "ngana",
  //   audio: "/audios/ngana.mp3",
  // },
  // {
  //   word: "rafeiro",
  //   audio: "/audios/rafeiro.mp3",
  // },
  // {
  //   word: "fodido",
  //   audio: "/audios/fodido.mp3",
  // },
  // {
  //   word: "lixado",
  //   audio: "/audios/lixado.mp3",
  // },
  // {
  //   word: "chumbar",
  //   audio: "/audios/chumbar.mp3",
  // },
  // {
  //   word: "manguitar",
  //   audio: "/audios/manguitar.mp3",
  // },
  // {
  //   word: "manguito",
  //   audio: "/audios/manguito.mp3",
  // },
  // {
  //   word: "peso",
  //   audio: "/audios/peso.mp3",
  // },
  // {
  //   word: "piteu",
  //   audio: "/audios/piteu.mp3",
  // },
  // {
  //   word: "pesar",
  //   audio: "/audios/pesar.mp3",
  // },
  // {
  //   word: "chumbo",
  //   audio: "/audios/chumbo.mp3",
  // },
  // {
  //   word: "matabicho",
  //   audio: "/audios/matabicho.mp3",
  // },
  // {
  //   word: "matako",
  //   audio: "/audios/matako.mp3",
  // },
  // {
  //   word: "xuxuta",
  //   audio: "/audios/xuxuta.mp3",
  // },
  // {
  //   word: "baga",
  //   audio: "/audios/baga.mp3",
  // },
  // {
  //   word: "bagar",
  //   audio: "/audios/bagar.mp3",
  // },
  // {
  //   word: "coloca",
  //   audio: "/audios/coloca.mp3",
  // },
  // {
  //   word: "bangão",
  //   audio: "/audios/bangão.mp3",
  // },
  // {
  //   word: "boda",
  //   audio: "/audios/boda.mp3",
  // },
  // {
  //   word: "boyado",
  //   audio: "/audios/boyado.mp3",
  // },
  // {
  //   word: "pacotes",
  //   audio: "/audios/pacotes.mp3",
  // },
  // {
  //   word: "sair do armário",
  //   audio: "/audios/sair do armário.mp3",
  // },
  // {
  //   word: "amarelar",
  //   audio: "/audios/amarelar.mp3",
  // },
  // {
  //   word: "feijão",
  //   audio: "/audios/feijão.mp3",
  // },
  // {
  //   word: "rede",
  //   audio: "/audios/rede.mp3",
  // },
  // {
  //   word: "arrebentar",
  //   audio: "/audios/arrebentar.mp3",
  // },
  // {
  //   word: "descascar",
  //   audio: "/audios/descascar.mp3",
  // },
  // {
  //   word: "desgastar",
  //   audio: "/audios/desgastar.mp3",
  // },
  // {
  //   word: "descair",
  //   audio: "/audios/descair.mp3",
  // },
  // {
  //   word: "pedido",
  //   audio: "/audios/pedido.mp3",
  // },
  // {
  //   word: "borno",
  //   audio: "/audios/borno.mp3",
  // },
  // {
  //   word: "lambreta",
  //   audio: "/audios/lambreta.mp3",
  // },
  // {
  //   word: "sapar",
  //   audio: "/audios/sapar.mp3",
  // },
  // {
  //   word: "nené",
  //   audio: "/audios/nené.mp3",
  // },
  // {
  //   word: "matabela",
  //   audio: "/audios/matabela.mp3",
  // },
  // {
  //   word: "cabaz",
  //   audio: "/audios/cabaz.mp3",
  // },
  // {
  //   word: "calhar",
  //   audio: "/audios/calhar.mp3",
  // },
  // {
  //   word: "cabrité",
  //   audio: "/audios/cabrité.mp3",
  // },
  // {
  //   word: "kalundu",
  //   audio: "/audios/kalundu.mp3",
  // },
  // {
  //   word: "caxico",
  //   audio: "/audios/caxico.mp3",
  // },
  // {
  //   word: "pong",
  //   audio: "/audios/pong.mp3",
  // },
  // {
  //   word: "compincha",
  //   audio: "/audios/compincha.mp3",
  // },
  // {
  //   word: "curibota",
  //   audio: "/audios/curibota.mp3",
  // },
  // {
  //   word: "dar cabo",
  //   audio: "/audios/dar cabo.mp3",
  // },
  // {
  //   word: "dipanda",
  //   audio: "/audios/dipanda.mp3",
  // },
  // {
  //   word: "fardo",
  //   audio: "/audios/fardo.mp3",
  // },
  // {
  //   word: "esquadra",
  //   audio: "/audios/esquadra.mp3",
  // },
  // {
  //   word: "fezada",
  //   audio: "/audios/fezada.mp3",
  // },
  // {
  //   word: "fuba",
  //   audio: "/audios/fuba.mp3",
  // },
  // {
  //   word: "gigoló",
  //   audio: "/audios/gigoló.mp3",
  // },
  // {
  //   word: "nelay",
  //   audio: "/audios/nelay.mp3",
  // },
  // {
  //   word: "gelado",
  //   audio: "/audios/gelado.mp3",
  // },
  // {
  //   word: "gelo",
  //   audio: "/audios/gelo.mp3",
  // },
  // {
  //   word: "gelar",
  //   audio: "/audios/gelar.mp3",
  // },
  // {
  //   word: "divisão",
  //   audio: "/audios/divisão.mp3",
  // },
  // {
  //   word: "chupangui",
  //   audio: "/audios/chupangui.mp3",
  // },
  // {
  //   word: "katujão",
  //   audio: "/audios/katujão.mp3",
  // },
  // {
  //   word: "bica",
  //   audio: "/audios/bica.mp3",
  // },
  // {
  //   word: "pilo",
  //   audio: "/audios/pilo.mp3",
  // },
  // {
  //   word: "duki",
  //   audio: "/audios/duki.mp3",
  // },
  // {
  //   word: "terno",
  //   audio: "/audios/terno.mp3",
  // },
  // {
  //   word: "kina",
  //   audio: "/audios/kina.mp3",
  // },
  // {
  //   word: "skidilson",
  //   audio: "/audios/skidilson.mp3",
  // },
  // {
  //   word: "penale",
  //   audio: "/audios/penale.mp3",
  // },
  // {
  //   word: "picolé",
  //   audio: "/audios/picolé.mp3",
  // },
  // {
  //   word: "gajo",
  //   audio: "/audios/gajo.mp3",
  // },
  // {
  //   word: "jikulumessu",
  //   audio: "/audios/jikulumessu.mp3",
  // },
  // {
  //   word: "madié",
  //   audio: "/audios/madié.mp3",
  // },
  // {
  //   word: "mangonheiro",
  //   audio: "/audios/mangonheiro.mp3",
  // },
  // {
  //   word: "mangonhar",
  //   audio: "/audios/mangonhar.mp3",
  // },
  // {
  //   word: "nabo",
  //   audio: "/audios/nabo.mp3",
  // },
  // {
  //   word: "panca",
  //   audio: "/audios/panca.mp3",
  // },
  // {
  //   word: "partir o braço",
  //   audio: "/audios/partir o braço.mp3",
  // },
  // {
  //   word: "chular",
  //   audio: "/audios/chular.mp3",
  // },
  // {
  //   word: "chulo",
  //   audio: "/audios/chulo.mp3",
  // },
  // {
  //   word: "pula",
  //   audio: "/audios/pula.mp3",
  // },
  // {
  //   word: "kilombo",
  //   audio: "/audios/kilombo.mp3",
  // },
  // {
  //   word: "kitaba",
  //   audio: "/audios/kitaba.mp3",
  // },
  // {
  //   word: "sumo",
  //   audio: "/audios/sumo.mp3",
  // },
  // {
  //   word: "salo",
  //   audio: "/audios/salo.mp3",
  // },
  // {
  //   word: "worki",
  //   audio: "/audios/worki.mp3",
  // },
  // {
  //   word: "tuga",
  //   audio: "/audios/tuga.mp3",
  // },
  // {
  //   word: "zuca",
  //   audio: "/audios/zuca.mp3",
  // },
  // {
  //   word: "bibi",
  //   audio: "/audios/bibi.mp3",
  // },
  // {
  //   word: "langa",
  //   audio: "/audios/langa.mp3",
  // },
  // {
  //   word: "mamadu",
  //   audio: "/audios/mamadu.mp3",
  // },
  // {
  //   word: "catinga",
  //   audio: "/audios/catinga.mp3",
  // },
  // {
  //   word: "sovaco",
  //   audio: "/audios/sovaco.mp3",
  // },
  // {
  //   word: "caçula",
  //   audio: "/audios/caçula.mp3",
  // },
  // {
  //   word: "cambuta",
  //   audio: "/audios/cambuta.mp3",
  // },
  // {
  //   word: "djopilangá",
  //   audio: "/audios/djopilangá.mp3",
  // },
  // {
  //   word: "kimbanda",
  //   audio: "/audios/kimbanda.mp3",
  // },
  // {
  //   word: "muzumbo",
  //   audio: "/audios/muzumbo.mp3",
  // },
  // {
  //   word: "fobado",
  //   audio: "/audios/fobado.mp3",
  // },
  // {
  //   word: "aiué",
  //   audio: "/audios/aiué.mp3",
  // },
  // {
  //   word: "tezo",
  //   audio: "/audios/tezo.mp3",
  // },
  // {
  //   word: "aldrabar",
  //   audio: "/audios/aldrabar.mp3",
  // },
  // {
  //   word: "cambaio",
  //   audio: "/audios/cambaio.mp3",
  // },
  // {
  //   word: "bombó molhou",
  //   audio: "/audios/bombó molhou.mp3",
  // },
  // {
  //   word: "bafocar",
  //   audio: "/audios/bafocar.mp3",
  // },
  // {
  //   word: "bluza",
  //   audio: "/audios/bluza.mp3",
  // },
  // {
  //   word: "barriguinha",
  //   audio: "/audios/barriguinha.mp3",
  // },
  // {
  //   word: "cutar",
  //   audio: "/audios/cutar.mp3",
  // },
  // {
  //   word: "mbila",
  //   audio: "/audios/mbila.mp3",
  // },
  // {
  //   word: "boléia",
  //   audio: "/audios/boléia.mp3",
  // },
  // {
  //   word: "confartador",
  //   audio: "/audios/confartador.mp3",
  // },
  // {
  //   word: "yabará",
  //   audio: "/audios/yabará.mp3",
  // },
  // {
  //   word: "puta",
  //   audio: "/audios/puta.mp3",
  // },
  // {
  //   word: "habilidosa",
  //   audio: "/audios/habilidosa.mp3",
  // },
  // {
  //   word: "minete",
  //   audio: "/audios/minete.mp3",
  // },
  // {
  //   word: "pitiscar",
  //   audio: "/audios/pitiscar.mp3",
  // },
  // {
  //   word: "kanibal",
  //   audio: "/audios/kanibal.mp3",
  // },
  // {
  //   word: "bobó",
  //   audio: "/audios/bobó.mp3",
  // },
  // {
  //   word: "broche",
  //   audio: "/audios/broche.mp3",
  // },
  // {
  //   word: "cunete",
  //   audio: "/audios/cunete.mp3",
  // },
  // {
  //   word: "jolar",
  //   audio: "/audios/jolar.mp3",
  // },
  // {
  //   word: "gera",
  //   audio: "/audios/gera.mp3",
  // },
  // {
  //   word: "comboio",
  //   audio: "/audios/comboio.mp3",
  // },
  // {
  //   word: "geraldo",
  //   audio: "/audios/geraldo.mp3",
  // },
  // {
  //   word: "xaxar",
  //   audio: "/audios/xaxar.mp3",
  // },
  // {
  //   word: "xaxo",
  //   audio: "/audios/xaxo.mp3",
  // },
  // {
  //   word: "kafoia",
  //   audio: "/audios/kafoia.mp3",
  // },
  // {
  //   word: "reira",
  //   audio: "/audios/reira.mp3",
  // },
  // {
  //   word: "vuzar",
  //   audio: "/audios/vuzar.mp3",
  // },
  // {
  //   word: "buja",
  //   audio: "/audios/buja.mp3",
  // },
  // {
  //   word: "turrum",
  //   audio: "/audios/turrum.mp3",
  // },
  // {
  //   word: "sebem",
  //   audio: "/audios/sebem.mp3",
  // },
  // {
  //   word: "zombar",
  //   audio: "/audios/zombar.mp3",
  // },
  // {
  //   word: "punheta",
  //   audio: "/audios/punheta.mp3",
  // },
  // {
  //   word: "truta",
  //   audio: "/audios/truta.mp3",
  // },
  // {
  //   word: "tropunkuna",
  //   audio: "/audios/tropunkuna.mp3",
  // },
  // {
  //   word: "tramancar",
  //   audio: "/audios/tramancar.mp3",
  // },
  // {
  //   word: "totolar",
  //   audio: "/audios/totolar.mp3",
  // },
  // {
  //   word: "de ketchup",
  //   audio: "/audios/de ketchup.mp3",
  // },
  // {
  //   word: "vender vinho",
  //   audio: "/audios/vender vinho.mp3",
  // },
  // {
  //   word: "pikete",
  //   audio: "/audios/pikete.mp3",
  // },
  // {
  //   word: "plantão",
  //   audio: "/audios/plantão.mp3",
  // },
  // {
  //   word: "teketar",
  //   audio: "/audios/teketar.mp3",
  // },
  // {
  //   word: "medinho",
  //   audio: "/audios/medinho.mp3",
  // },
  // {
  //   word: "tejo",
  //   audio: "/audios/tejo.mp3",
  // },
  // {
  //   word: "sussa",
  //   audio: "/audios/sussa.mp3",
  // },
  // {
  //   word: "rochar",
  //   audio: "/audios/rochar.mp3",
  // },
  // {
  //   word: "raço",
  //   audio: "/audios/raço.mp3",
  // },
  // {
  //   word: "raias",
  //   audio: "/audios/raias.mp3",
  // },
  // {
  //   word: "pitar",
  //   audio: "/audios/pitar.mp3",
  // },
  // {
  //   word: "fion",
  //   audio: "/audios/fion.mp3",
  // },
  // {
  //   word: "patar",
  //   audio: "/audios/patar.mp3",
  // },
  // {
  //   word: "paiar",
  //   audio: "/audios/paiar.mp3",
  // },
  // {
  //   word: "nguirra",
  //   audio: "/audios/nguirra.mp3",
  // },
  // {
  //   word: "nhanhar",
  //   audio: "/audios/nhanhar.mp3",
  // },
  // {
  //   word: "nhanhado",
  //   audio: "/audios/nhanhado.mp3",
  // },
  // {
  //   word: "ngimbola",
  //   audio: "/audios/ngimbola.mp3",
  // },
  // {
  //   word: "ngimbo",
  //   audio: "/audios/ngimbo.mp3",
  // },
  // {
  //   word: "nganza",
  //   audio: "/audios/nganza.mp3",
  // },
  // {
  //   word: "nduta",
  //   audio: "/audios/nduta.mp3",
  // },
  // {
  //   word: "naite",
  //   audio: "/audios/naite.mp3",
  // },
  // {
  //   word: "mirmã",
  //   audio: "/audios/mirmã.mp3",
  // },
  // {
  //   word: "broto",
  //   audio: "/audios/broto.mp3",
  // },
  // {
  //   word: "broca",
  //   audio: "/audios/broca.mp3",
  // },
  // {
  //   word: "mimo",
  //   audio: "/audios/mimo.mp3",
  // },
  // {
  //   word: "micheiro",
  //   audio: "/audios/micheiro.mp3",
  // },
  // {
  //   word: "biscateiro",
  //   audio: "/audios/biscateiro.mp3",
  // },
  // {
  //   word: "roboteiro",
  //   audio: "/audios/roboteiro.mp3",
  // },
  // {
  //   word: "mbaco",
  //   audio: "/audios/mbaco.mp3",
  // },
  // {
  //   word: "mormão",
  //   audio: "/audios/mormão.mp3",
  // },
  // {
  //   word: "mulumba",
  //   audio: "/audios/mulumba.mp3",
  // },
  // {
  //   word: "nuceque",
  //   audio: "/audios/nuceque.mp3",
  // },
  // {
  //   word: "rabar",
  //   audio: "/audios/rabar.mp3",
  // },
  // {
  //   word: "remar",
  //   audio: "/audios/remar.mp3",
  // },
  // {
  //   word: "mbaia",
  //   audio: "/audios/mbaia.mp3",
  // },
  // {
  //   word: "mayar",
  //   audio: "/audios/mayar.mp3",
  // },
  // {
  //   word: "tuji",
  //   audio: "/audios/tuji.mp3",
  // },
  // {
  //   word: "manguitar",
  //   audio: "/audios/manguitar.mp3",
  // },
  // {
  //   word: "dê braço",
  //   audio: "/audios/dê braço.mp3",
  // },
  // {
  //   word: "guda",
  //   audio: "/audios/guda.mp3",
  // },
  // {
  //   word: "sardão",
  //   audio: "/audios/sardão.mp3",
  // },
  // {
  //   word: "fogosa",
  //   audio: "/audios/fogosa.mp3",
  // },
  // {
  //   word: "malembe",
  //   audio: "/audios/malembe.mp3",
  // },
  // {
  //   word: "wafu",
  //   audio: "/audios/wafu.mp3",
  // },
  // {
  //   word: "dibinguilé",
  //   audio: "/audios/dibinguilé.mp3",
  // },
  // {
  //   word: "wassa",
  //   audio: "/audios/wassa.mp3",
  // },
  // {
  //   word: "da bonita",
  //   audio: "/audios/da bonita.mp3",
  // },
  // {
  //   word: "pula pula",
  //   audio: "/audios/pula pula.mp3",
  // },
  // {
  //   word: "tutu",
  //   audio: "/audios/tutu.mp3",
  // },
  // {
  //   word: "mikate",
  //   audio: "/audios/mikate.mp3",
  // },
  // {
  //   word: "coisinho",
  //   audio: "/audios/coisinho.mp3",
  // },
  // {
  //   word: "bulukutu",
  //   audio: "/audios/bulukutu.mp3",
  // },
  // {
  //   word: "biba",
  //   audio: "/audios/biba.mp3",
  // },
  // {
  //   word: "babi",
  //   audio: "/audios/babi.mp3",
  // },
  // {
  //   word: "pipito",
  //   audio: "/audios/pipito.mp3",
  // },
  // {
  //   word: "latona",
  //   audio: "/audios/latona.mp3",
  // },
  // {
  //   word: "laton",
  //   audio: "/audios/laton.mp3",
  // },
  // {
  //   word: "mulata",
  //   audio: "/audios/mulata.mp3",
  // },
  // {
  //   word: "sereia",
  //   audio: "/audios/sereia.mp3",
  // },
  // {
  //   word: "kamabwin",
  //   audio: "/audios/kamabwin.mp3",
  // },
  // {
  //   word: "kubar",
  //   audio: "/audios/kubar.mp3",
  // },
  // {
  //   word: "entregar",
  //   audio: "/audios/entregar.mp3",
  // },
  // {
  //   word: "dar o caldo",
  //   audio: "/audios/dar o caldo.mp3",
  // },
  // {
  //   word: "kunga",
  //   audio: "/audios/kunga.mp3",
  // },
  // {
  //   word: "kunanga",
  //   audio: "/audios/kunanga.mp3",
  // },
  // {
  //   word: "kuarra",
  //   audio: "/audios/kuarra.mp3",
  // },
  // {
  //   word: "koxito",
  //   audio: "/audios/koxito.mp3",
  // },
  // {
  //   word: "kilí",
  //   audio: "/audios/kilí.mp3",
  // },
  // {
  //   word: "kimbo",
  //   audio: "/audios/kimbo.mp3",
  // },
  // {
  //   word: "kenga",
  //   audio: "/audios/kenga.mp3",
  // },
  // {
  //   word: "jibar",
  //   audio: "/audios/jibar.mp3",
  // },
  // {
  //   word: "neré",
  //   audio: "/audios/neré.mp3",
  // },
  // {
  //   word: "inuvé",
  //   audio: "/audios/inuvé.mp3",
  // },
  // {
  //   word: "intrujão",
  //   audio: "/audios/intrujão.mp3",
  // },
  // {
  //   word: "batata",
  //   audio: "/audios/batata.mp3",
  // },
  // {
  //   word: "grife",
  //   audio: "/audios/grife.mp3",
  // },
  // {
  //   word: "chipala",
  //   audio: "/audios/chipala.mp3",
  // },
  // {
  //   word: "djigubili",
  //   audio: "/audios/djigubili.mp3",
  // },
  // {
  //   word: "xobota",
  //   audio: "/audios/xobota.mp3",
  // },
  // {
  //   word: "bucha",
  //   audio: "/audios/bucha.mp3",
  // },
  // {
  //   word: "rei lobo",
  //   audio: "/audios/rei lobo.mp3",
  // },
  // {
  //   word: "lobaksi",
  //   audio: "/audios/lobaksi.mp3",
  // },
  // {
  //   word: "choco",
  //   audio: "/audios/choco.mp3",
  // },
  // {
  //   word: "xobotice",
  //   audio: "/audios/xobotice.mp3",
  // },
  // {
  //   word: "kadia",
  //   audio: "/audios/kadia.mp3",
  // },
  // {
  //   word: "kandja",
  //   audio: "/audios/kandja.mp3",
  // },
  // {
  //   word: "kapanga",
  //   audio: "/audios/kapanga.mp3",
  // },
  // {
  //   word: "cagar",
  //   audio: "/audios/cagar.mp3",
  // },
  // {
  //   word: "bumbar",
  //   audio: "/audios/bumbar.mp3",
  // },
  // {
  //   word: "xuxuado",
  //   audio: "/audios/xuxuado.mp3",
  // },
  // {
  //   word: "biolo",
  //   audio: "/audios/biolo.mp3",
  // },
  // {
  //   word: "betume",
  //   audio: "/audios/betume.mp3",
  // },
  // {
  //   word: "bidon",
  //   audio: "/audios/bidon.mp3",
  // },
  // {
  //   word: "benga",
  //   audio: "/audios/benga.mp3",
  // },
  // {
  //   word: "bebucho",
  //   audio: "/audios/bebucho.mp3",
  // },
  // {
  //   word: "finingó",
  //   audio: "/audios/finingó.mp3",
  // },
  // {
  //   word: "fininho",
  //   audio: "/audios/fininho.mp3",
  // },
  // {
  //   word: "auá",
  //   audio: "/audios/auá.mp3",
  // },
  // {
  //   word: "lume",
  //   audio: "/audios/lume.mp3",
  // },
  // {
  //   word: "bifar",
  //   audio: "/audios/bifar.mp3",
  // },
  // {
  //   word: "bondar",
  //   audio: "/audios/bondar.mp3",
  // },
  // {
  //   word: "buluzento",
  //   audio: "/audios/buluzento.mp3",
  // },
  // {
  //   word: "gilson",
  //   audio: "/audios/gilson.mp3",
  // },
  // {
  //   word: "balar",
  //   audio: "/audios/balar.mp3",
  // },
  // {
  //   word: "cair de mota",
  //   audio: "/audios/cair de mota.mp3",
  // },
  // {
  //   word: "panó",
  //   audio: "/audios/panó.mp3",
  // },
  // {
  //   word: "bluetooth",
  //   audio: "/audios/bluetooth.mp3",
  // },
  // {
  //   word: "makuku",
  //   audio: "/audios/makuku.mp3",
  // },
  // {
  //   word: "pocoyo",
  //   audio: "/audios/pocoyo.mp3",
  // },
  // {
  //   word: "cabulo",
  //   audio: "/audios/cabulo.mp3",
  // },
  // {
  //   word: "skimini",
  //   audio: "/audios/skimini.mp3",
  // },
  // {
  //   word: "draivar",
  //   audio: "/audios/draivar.mp3",
  // },
  // {
  //   word: "guiar",
  //   audio: "/audios/guiar.mp3",
  // },
  // {
  //   word: "salaboatar",
  //   audio: "/audios/salaboatar.mp3",
  // },
  // {
  //   word: "bukar",
  //   audio: "/audios/bukar.mp3",
  // },
  // {
  //   word: "ladjum",
  //   audio: "/audios/ladjum.mp3",
  // },
  // {
  //   word: "buki",
  //   audio: "/audios/buki.mp3",
  // },
  // {
  //   word: "buloko",
  //   audio: "/audios/buloko.mp3",
  // },
  // {
  //   word: "facada",
  //   audio: "/audios/facada.mp3",
  // },
  // {
  //   word: "pedrada",
  //   audio: "/audios/pedrada.mp3",
  // },
  // {
  //   word: "bega",
  //   audio: "/audios/bega.mp3",
  // },
  // {
  //   word: "trochuda",
  //   audio: "/audios/trochuda.mp3",
  // },
  // {
  //   word: "uni",
  //   audio: "/audios/uni.mp3",
  // },
  // {
  //   word: "sculão",
  //   audio: "/audios/sculão.mp3",
  // },
  // {
  //   word: "sulão",
  //   audio: "/audios/sulão.mp3",
  // },
  // {
  //   word: "susu",
  //   audio: "/audios/susu.mp3",
  // },
  // {
  //   word: "ngulo",
  //   audio: "/audios/ngulo.mp3",
  // },
  // {
  //   word: "nguto",
  //   audio: "/audios/nguto.mp3",
  // },
  // {
  //   word: "ngutar",
  //   audio: "/audios/ngutar.mp3",
  // },
  // {
  //   word: "balo",
  //   audio: "/audios/balo.mp3",
  // },
  // {
  //   word: "toloba",
  //   audio: "/audios/toloba.mp3",
  // },
  // {
  //   word: "diboba",
  //   audio: "/audios/diboba.mp3",
  // },
  // {
  //   word: "buni",
  //   audio: "/audios/buni.mp3",
  // },
  // {
  //   word: "skwata",
  //   audio: "/audios/skwata.mp3",
  // },
  // {
  //   word: "mwá",
  //   audio: "/audios/mwá.mp3",
  // },
  // {
  //   word: "cimeira",
  //   audio: "/audios/cimeira.mp3",
  // },
  // {
  //   word: "baxeira",
  //   audio: "/audios/baxeira.mp3",
  // },
  // {
  //   word: "catorze quinze",
  //   audio: "/audios/catorze quinze.mp3",
  // },
  // {
  //   word: "ciente",
  //   audio: "/audios/ciente.mp3",
  // },
  // {
  //   word: "badjabu",
  //   audio: "/audios/badjabu.mp3",
  // },
  // {
  //   word: "pertubado",
  //   audio: "/audios/pertubado.mp3",
  // },
  // {
  //   word: "aprumar",
  //   audio: "/audios/aprumar.mp3",
  // },
  // {
  //   word: "aleijada",
  //   audio: "/audios/aleijada.mp3",
  // },
  // {
  //   word: "jacaré",
  //   audio: "/audios/jacaré.mp3",
  // },
  // {
  //   word: "quedzé",
  //   audio: "/audios/quedzé.mp3",
  // },
  // {
  //   word: "borla",
  //   audio: "/audios/borla.mp3",
  // },
  // {
  //   word: "cuyuyu",
  //   audio: "/audios/cuyuyu.mp3",
  // },
  // {
  //   word: "mindaje",
  //   audio: "/audios/mindaje.mp3",
  // },
  // {
  //   word: "jardada",
  //   audio: "/audios/jardada.mp3",
  // },
  // {
  //   word: "kambwá",
  //   audio: "/audios/kambwá.mp3",
  // },
  // {
  //   word: "kibuto",
  //   audio: "/audios/kibuto.mp3",
  // },
  // {
  //   word: "catanar",
  //   audio: "/audios/catanar.mp3",
  // },
  // {
  //   word: "kit",
  //   audio: "/audios/kit.mp3",
  // },
  // {
  //   word: "kixikila",
  //   audio: "/audios/kixikila.mp3",
  // },
  // {
  //   word: "kupapata",
  //   audio: "/audios/kupapata.mp3",
  // },
  // {
  //   word: "lábia",
  //   audio: "/audios/lábia.mp3",
  // },
  // {
  //   word: "mulato",
  //   audio: "/audios/mulato.mp3",
  // },
  // {
  //   word: "mayuya",
  //   audio: "/audios/mayuya.mp3",
  // },
  // {
  //   word: "xuxu",
  //   audio: "/audios/xuxu.mp3",
  // },
  // {
  //   word: "agarrado",
  //   audio: "/audios/agarrado.mp3",
  // },
  // {
  //   word: "lisa",
  //   audio: "/audios/lisa.mp3",
  // },
  // {
  //   word: "xinguilar",
  //   audio: "/audios/xinguilar.mp3",
  // },
  // {
  //   word: "xinha",
  //   audio: "/audios/xinha.mp3",
  // },
  // {
  //   word: "tamu",
  //   audio: "/audios/tamu.mp3",
  // },
  // {
  //   word: "nomalanga",
  //   audio: "/audios/nomalanga.mp3",
  // },
  // {
  //   word: "swag",
  //   audio: "/audios/swag.mp3",
  // },
  // {
  //   word: "gestora",
  //   audio: "/audios/gestora.mp3",
  // },
  // {
  //   word: "mãe grande",
  //   audio: "/audios/mãe grande.mp3",
  // },
  // {
  //   word: "numa",
  //   audio: "/audios/numa.mp3",
  // },
  // {
  //   word: "purial",
  //   audio: "/audios/purial.mp3",
  // },
  // {
  //   word: "salafraia",
  //   audio: "/audios/salafraia.mp3",
  // },
  // {
  //   word: "gasilha",
  //   audio: "/audios/gasilha.mp3",
  // },
  // {
  //   word: "bakoba",
  //   audio: "/audios/bakoba.mp3",
  // },
  // {
  //   word: "birutar",
  //   audio: "/audios/birutar.mp3",
  // },
  // {
  //   word: "mana madó",
  //   audio: "/audios/mana madó.mp3",
  // },
  // {
  //   word: "madó",
  //   audio: "/audios/madó.mp3",
  // },
  // {
  //   word: "mbiembiembié",
  //   audio: "/audios/mbiembiembié.mp3",
  // },
  // {
  //   word: "aputarar",
  //   audio: "/audios/aputarar.mp3",
  // },
  // {
  //   word: "panina",
  //   audio: "/audios/panina.mp3",
  // },
  // {
  //   word: "maria rapaz",
  //   audio: "/audios/maria rapaz.mp3",
  // },
  // {
  //   word: "rabuda",
  //   audio: "/audios/rabuda.mp3",
  // },
  // {
  //   word: "rabo",
  //   audio: "/audios/rabo.mp3",
  // },
  // {
  //   word: "desbuenenar",
  //   audio: "/audios/desbuenenar.mp3",
  // },
  // {
  //   word: "tirar o ti mingo da cadeia",
  //   audio: "/audios/tirar o ti mingo da cadeia.mp3",
  // },
  // {
  //   word: "ti",
  //   audio: "/audios/ti.mp3",
  // },
  // {
  //   word: "txu",
  //   audio: "/audios/txu.mp3",
  // },
  // {
  //   word: "domboló",
  //   audio: "/audios/domboló.mp3",
  // },
  // {
  //   word: "tapado",
  //   audio: "/audios/tapado.mp3",
  // },
  // {
  //   word: "tabú",
  //   audio: "/audios/tabú.mp3",
  // },
  // {
  //   word: "bumbi",
  //   audio: "/audios/bumbi.mp3",
  // },
  // {
  //   word: "ndin",
  //   audio: "/audios/ndin.mp3",
  // },
  // {
  //   word: "mbanje",
  //   audio: "/audios/mbanje.mp3",
  // },
  // {
  //   word: "xtrubulho",
  //   audio: "/audios/xtrubulho.mp3",
  // },
  // {
  //   word: "xbolas",
  //   audio: "/audios/xbolas.mp3",
  // },
  // {
  //   word: "mbunzo",
  //   audio: "/audios/mbunzo.mp3",
  // },
  // {
  //   word: "bunzo",
  //   audio: "/audios/bunzo.mp3",
  // },
  // {
  //   word: "yoga",
  //   audio: "/audios/yoga.mp3",
  // },
  // {
  //   word: "mbumbi",
  //   audio: "/audios/mbumbi.mp3",
  // },
  // {
  //   word: "tundimbo",
  //   audio: "/audios/tundimbo.mp3",
  // },
  // {
  //   word: "cuno",
  //   audio: "/audios/cuno.mp3",
  // },
  // {
  //   word: "perar",
  //   audio: "/audios/perar.mp3",
  // },
  // {
  //   word: "kilamu",
  //   audio: "/audios/kilamu.mp3",
  // },
  // {
  //   word: "kibulo",
  //   audio: "/audios/kibulo.mp3",
  // },
  // {
  //   word: "waridu",
  //   audio: "/audios/waridu.mp3",
  // },
  // {
  //   word: "whatsiru",
  //   audio: "/audios/whatsiru.mp3",
  // },
  // {
  //   word: "feibí",
  //   audio: "/audios/feibí.mp3",
  // },
  // {
  //   word: "zé",
  //   audio: "/audios/zé.mp3",
  // },
  // {
  //   word: "liamba",
  //   audio: "/audios/liamba.mp3",
  // },
  // {
  //   word: "djamba",
  //   audio: "/audios/djamba.mp3",
  // },
  // {
  //   word: "boy",
  //   audio: "/audios/boy.mp3",
  // },
  // {
  //   word: "kuxi",
  //   audio: "/audios/kuxi.mp3",
  // },
  // {
  //   word: "piloto",
  //   audio: "/audios/piloto.mp3",
  // },
  // {
  //   word: "birra",
  //   audio: "/audios/birra.mp3",
  // },
  // {
  //   word: "torra",
  //   audio: "/audios/torra.mp3",
  // },
  // {
  //   word: "torrar",
  //   audio: "/audios/torrar.mp3",
  // },
  // {
  //   word: "tirar água do joelho",
  //   audio: "/audios/tirar água do joelho.mp3",
  // },
  // {
  //   word: "comekiê",
  //   audio: "/audios/comekiê.mp3",
  // },
  // {
  //   word: "mekiê",
  //   audio: "/audios/mekiê.mp3",
  // },
  // {
  //   word: "mundinho",
  //   audio: "/audios/mundinho.mp3",
  // },
  // {
  //   word: "espragata",
  //   audio: "/audios/espragata.mp3",
  // },
  // {
  //   word: "pelar",
  //   audio: "/audios/pelar.mp3",
  // },
  // {
  //   word: "bakobar",
  //   audio: "/audios/bakobar.mp3",
  // },
  // {
  //   word: "tamujuntos",
  //   audio: "/audios/tamujuntos.mp3",
  // },
  // {
  //   word: "laminagem",
  //   audio: "/audios/laminagem.mp3",
  // },
  // {
  //   word: "tropa",
  //   audio: "/audios/tropa.mp3",
  // },
  // {
  //   word: "duro",
  //   audio: "/audios/duro.mp3",
  // },
  // {
  //   word: "mutchupako",
  //   audio: "/audios/mutchupako.mp3",
  // },
  // {
  //   word: "mamoite",
  //   audio: "/audios/mamoite.mp3",
  // },
  // {
  //   word: "papoite",
  //   audio: "/audios/papoite.mp3",
  // },
  // {
  //   word: "velho",
  //   audio: "/audios/velho.mp3",
  // },
  // {
  //   word: "wawa",
  //   audio: "/audios/wawa.mp3",
  // },
  // {
  //   word: "ruca",
  //   audio: "/audios/ruca.mp3",
  // },
  // {
  //   word: "barraba",
  //   audio: "/audios/barraba.mp3",
  // },
  // {
  //   word: "careca",
  //   audio: "/audios/careca.mp3",
  // },
  // {
  //   word: "pincho",
  //   audio: "/audios/pincho.mp3",
  // },
  // {
  //   word: "teipe",
  //   audio: "/audios/teipe.mp3",
  // },
  // {
  //   word: "buba",
  //   audio: "/audios/buba.mp3",
  // },
  // {
  //   word: "digital",
  //   audio: "/audios/digital.mp3",
  // },
  // {
  //   word: "jindungo",
  //   audio: "/audios/jindungo.mp3",
  // },
  // {
  //   word: "cú doce",
  //   audio: "/audios/cú doce.mp3",
  // },
  // {
  //   word: "sakamadesso",
  //   audio: "/audios/sakamadesso.mp3",
  // },
  // {
  //   word: "comando",
  //   audio: "/audios/comando.mp3",
  // },
  // {
  //   word: "esculachar",
  //   audio: "/audios/esculachar.mp3",
  // },
  // {
  //   word: "xibu",
  //   audio: "/audios/xibu.mp3",
  // },
  // {
  //   word: "pakistão",
  //   audio: "/audios/pakistão.mp3",
  // },
  // {
  //   word: "tucha",
  //   audio: "/audios/tucha.mp3",
  // },
  // {
  //   word: "abutar",
  //   audio: "/audios/abutar.mp3",
  // },
  // {
  //   word: "kibiona",
  //   audio: "/audios/kibiona.mp3",
  // },
  // {
  //   word: "cona",
  //   audio: "/audios/cona.mp3",
  // },
  // {
  //   word: "pila",
  //   audio: "/audios/pila.mp3",
  // },
  // {
  //   word: "piça",
  //   audio: "/audios/piça.mp3",
  // },
  // {
  //   word: "piloló",
  //   audio: "/audios/piloló.mp3",
  // },
  // {
  //   word: "makumba",
  //   audio: "/audios/makumba.mp3",
  // },
  // {
  //   word: "guarita",
  //   audio: "/audios/guarita.mp3",
  // },
  // {
  //   word: "operativo",
  //   audio: "/audios/operativo.mp3",
  // },
  // {
  //   word: "pambala",
  //   audio: "/audios/pambala.mp3",
  // },
  // {
  //   word: "kiston",
  //   audio: "/audios/kiston.mp3",
  // },
  // {
  //   word: "kizé",
  //   audio: "/audios/kizé.mp3",
  // },
  // {
  //   word: "bizno",
  //   audio: "/audios/bizno.mp3",
  // },
  // {
  //   word: "matotinar",
  //   audio: "/audios/matotinar.mp3",
  // },
  // {
  //   word: "samerda",
  //   audio: "/audios/samerda.mp3",
  // },
  // {
  //   word: "bubutar",
  //   audio: "/audios/bubutar.mp3",
  // },
  // {
  //   word: "bubuta",
  //   audio: "/audios/bubuta.mp3",
  // },
  // {
  //   word: "pacular",
  //   audio: "/audios/pacular.mp3",
  // },
  // {
  //   word: "gasosa",
  //   audio: "/audios/gasosa.mp3",
  // },
  // {
  //   word: "kiksi",
  //   audio: "/audios/kiksi.mp3",
  // },
  // {
  //   word: "desenrascar",
  //   audio: "/audios/desenrascar.mp3",
  // },
  // {
  //   word: "desmontar",
  //   audio: "/audios/desmontar.mp3",
  // },
  // {
  //   word: "scurimbwin",
  //   audio: "/audios/scurimbwin.mp3",
  // },
  // {
  //   word: "kizaka preta",
  //   audio: "/audios/kizaka preta.mp3",
  // },
  // {
  //   word: "criminal",
  //   audio: "/audios/criminal.mp3",
  // },
  // {
  //   word: "quentinho",
  //   audio: "/audios/quentinho.mp3",
  // },
  // {
  //   word: "último grito",
  //   audio: "/audios/último grito.mp3",
  // },
  // {
  //   word: "tapar",
  //   audio: "/audios/tapar.mp3",
  // },
  // {
  //   word: "lombongo",
  //   audio: "/audios/lombongo.mp3",
  // },
  // {
  //   word: "guito",
  //   audio: "/audios/guito.mp3",
  // },
  // {
  //   word: "jabá",
  //   audio: "/audios/jabá.mp3",
  // },
  // {
  //   word: "faz-me rir",
  //   audio: "/audios/faz-me rir.mp3",
  // },
  // {
  //   word: "bedame",
  //   audio: "/audios/bedame.mp3",
  // },
  // {
  //   word: "tanuma",
  //   audio: "/audios/tanuma.mp3",
  // },
  // {
  //   word: "vambazar",
  //   audio: "/audios/vambazar.mp3",
  // },
  // {
  //   word: "do babulo",
  //   audio: "/audios/do babulo.mp3",
  // },
  // {
  //   word: "babular",
  //   audio: "/audios/babular.mp3",
  // },
  // {
  //   word: "babulo",
  //   audio: "/audios/babulo.mp3",
  // },
  // {
  //   word: "kumbú",
  //   audio: "/audios/kumbú.mp3",
  // },
  // {
  //   word: "burlador",
  //   audio: "/audios/burlador.mp3",
  // },
  // {
  //   word: "cena",
  //   audio: "/audios/cena.mp3",
  // },
  // {
  //   word: "mambo",
  //   audio: "/audios/mambo.mp3",
  // },
  // {
  //   word: "mambo",
  //   audio: "/audios/mambo.mp3",
  // },
  // {
  //   word: "kibi",
  //   audio: "/audios/kibi.mp3",
  // },
  // {
  //   word: "xcalar",
  //   audio: "/audios/xcalar.mp3",
  // },
  // {
  //   word: "boyar",
  //   audio: "/audios/boyar.mp3",
  // },
  // {
  //   word: "fodelhão",
  //   audio: "/audios/fodelhão.mp3",
  // },
  // {
  //   word: "fliki",
  //   audio: "/audios/fliki.mp3",
  // },
  // {
  //   word: "gatuno",
  //   audio: "/audios/gatuno.mp3",
  // },
  // {
  //   word: "batuqueiro",
  //   audio: "/audios/batuqueiro.mp3",
  // },
  // {
  //   word: "patada",
  //   audio: "/audios/patada.mp3",
  // },
  // {
  //   word: "peladeiro",
  //   audio: "/audios/peladeiro.mp3",
  // },
  // {
  //   word: "guleiro",
  //   audio: "/audios/guleiro.mp3",
  // },
  // {
  //   word: "canoa",
  //   audio: "/audios/canoa.mp3",
  // },
  // {
  //   word: "rala",
  //   audio: "/audios/rala.mp3",
  // },
  // {
  //   word: "ralar",
  //   audio: "/audios/ralar.mp3",
  // },
  // {
  //   word: "peke",
  //   audio: "/audios/peke.mp3",
  // },
  // {
  //   word: "toca",
  //   audio: "/audios/toca.mp3",
  // },
  // {
  //   word: "loya",
  //   audio: "/audios/loya.mp3",
  // },
  // {
  //   word: "bufo",
  //   audio: "/audios/bufo.mp3",
  // },
  // {
  //   word: "bufar",
  //   audio: "/audios/bufar.mp3",
  // },
  // {
  //   word: "smirrar",
  //   audio: "/audios/smirrar.mp3",
  // },
  // {
  //   word: "gozeta",
  //   audio: "/audios/gozeta.mp3",
  // },
  // {
  //   word: "angolino",
  //   audio: "/audios/angolino.mp3",
  // },
  // {
  //   word: "nguelé",
  //   audio: "/audios/nguelé.mp3",
  // },
  // {
  //   word: "nguelu",
  //   audio: "/audios/nguelu.mp3",
  // },
  // {
  //   word: "vem às 14h",
  //   audio: "/audios/vem às 14h.mp3",
  // },
  // {
  //   word: "xibú",
  //   audio: "/audios/xibú.mp3",
  // },
  // {
  //   word: "babete",
  //   audio: "/audios/babete.mp3",
  // },
  // {
  //   word: "do game",
  //   audio: "/audios/do game.mp3",
  // },
  // {
  //   word: "game",
  //   audio: "/audios/game.mp3",
  // },
  // {
  //   word: "movimento",
  //   audio: "/audios/movimento.mp3",
  // },
  // {
  //   word: "mulumba",
  //   audio: "/audios/mulumba.mp3",
  // },
  // {
  //   word: "pica",
  //   audio: "/audios/pica.mp3",
  // },
  // {
  //   word: "fisga",
  //   audio: "/audios/fisga.mp3",
  // },
  // {
  //   word: "piri",
  //   audio: "/audios/piri.mp3",
  // },
  // {
  //   word: "mano",
  //   audio: "/audios/mano.mp3",
  // },
  // {
  //   word: "caipirinha",
  //   audio: "/audios/caipirinha.mp3",
  // },
  // {
  //   word: "xé",
  //   audio: "/audios/xé.mp3",
  // },
  // {
  //   word: "breda",
  //   audio: "/audios/breda.mp3",
  // },
  // {
  //   word: "papucho",
  //   audio: "/audios/papucho.mp3",
  // },
  // {
  //   word: "makulo",
  //   audio: "/audios/makulo.mp3",
  // },
  // {
  //   word: "kwanhama",
  //   audio: "/audios/kwanhama.mp3",
  // },
  // {
  //   word: "farinhento",
  //   audio: "/audios/farinhento.mp3",
  // },
  // {
  //   word: "sambapito",
  //   audio: "/audios/sambapito.mp3",
  // },
  // {
  //   word: "trigo limpo",
  //   audio: "/audios/trigo limpo.mp3",
  // },
  // {
  //   word: "trigueira",
  //   audio: "/audios/trigueira.mp3",
  // },
  // {
  //   word: "chandula",
  //   audio: "/audios/chandula.mp3",
  // },
  // {
  //   word: "cucu",
  //   audio: "/audios/cucu.mp3",
  // },
  // {
  //   word: "cucsi",
  //   audio: "/audios/cucsi.mp3",
  // },
  // {
  //   word: "irmã de luxo",
  //   audio: "/audios/irmã de luxo.mp3",
  // },
  // {
  //   word: "mulumbeiro",
  //   audio: "/audios/mulumbeiro.mp3",
  // },
  // {
  //   word: "mukuna",
  //   audio: "/audios/mukuna.mp3",
  // },
  // {
  //   word: "irmão de luxo",
  //   audio: "/audios/irmão de luxo.mp3",
  // },
  // {
  //   word: "nhado",
  //   audio: "/audios/nhado.mp3",
  // },
  // {
  //   word: "rata",
  //   audio: "/audios/rata.mp3",
  // },
  // {
  //   word: "bumbu",
  //   audio: "/audios/bumbu.mp3",
  // },
  // {
  //   word: "ngapa",
  //   audio: "/audios/ngapa.mp3",
  // },
  // {
  //   word: "dibengo",
  //   audio: "/audios/dibengo.mp3",
  // },
  // {
  //   word: "kilonga",
  //   audio: "/audios/kilonga.mp3",
  // },
  // {
  //   word: "franguité",
  //   audio: "/audios/franguité.mp3",
  // },
  // {
  //   word: "piçudo",
  //   audio: "/audios/piçudo.mp3",
  // },
  // {
  //   word: "água do chefe",
  //   audio: "/audios/água do chefe.mp3",
  // },
  // {
  //   word: "tumba",
  //   audio: "/audios/tumba.mp3",
  // },
  // {
  //   word: "surumbado",
  //   audio: "/audios/surumbado.mp3",
  // },
  // {
  //   word: "quadradinho",
  //   audio: "/audios/quadradinho.mp3",
  // },
  // {
  //   word: "dibo",
  //   audio: "/audios/dibo.mp3",
  // },
  // {
  //   word: "kamabal",
  //   audio: "/audios/kamabal.mp3",
  // },
  // {
  //   word: "rula",
  //   audio: "/audios/rula.mp3",
  // },
  // {
  //   word: "nu xtragó nada",
  //   audio: "/audios/nu xtragó nada.mp3",
  // },
  // {
  //   word: "magoga",
  //   audio: "/audios/magoga.mp3",
  // },
  // {
  //   word: "vovoite",
  //   audio: "/audios/vovoite.mp3",
  // },
  // {
  //   word: "batimento",
  //   audio: "/audios/batimento.mp3",
  // },
  // {
  //   word: "nóia",
  //   audio: "/audios/nóia.mp3",
  // },
  // {
  //   word: "vitaminada",
  //   audio: "/audios/vitaminada.mp3",
  // },
  // {
  //   word: "pocopoco",
  //   audio: "/audios/pocopoco.mp3",
  // },
  // {
  //   word: "chuinga",
  //   audio: "/audios/chuinga.mp3",
  // },
  // {
  //   word: "kinhunga",
  //   audio: "/audios/kinhunga.mp3",
  // },
  // {
  //   word: "vampira",
  //   audio: "/audios/vampira.mp3",
  // },
  // {
  //   word: "voadora",
  //   audio: "/audios/voadora.mp3",
  // },
  // {
  //   word: "da via",
  //   audio: "/audios/da via.mp3",
  // },
  // {
  //   word: "muzúbia",
  //   audio: "/audios/muzúbia.mp3",
  // },
  // {
  //   word: "micha",
  //   audio: "/audios/micha.mp3",
  // },
  // {
  //   word: "piso",
  //   audio: "/audios/piso.mp3",
  // },
  // {
  //   word: "pão",
  //   audio: "/audios/pão.mp3",
  // },
  // {
  //   word: "bolo",
  //   audio: "/audios/bolo.mp3",
  // },
  // {
  //   word: "bina",
  //   audio: "/audios/bina.mp3",
  // },
  // {
  //   word: "bazar",
  //   audio: "/audios/bazar.mp3",
  // },
  // {
  //   word: "né",
  //   audio: "/audios/né.mp3",
  // },
  // {
  //   word: "kubico",
  //   audio: "/audios/kubico.mp3",
  // },
  // {
  //   word: "blaiya",
  //   audio: "/audios/blaiya.mp3",
  // },
  // {
  //   word: "beta",
  //   audio: "/audios/beta.mp3",
  // },
  // {
  //   word: "betinha",
  //   audio: "/audios/betinha.mp3",
  // },
  // {
  //   word: "tchubi",
  //   audio: "/audios/tchubi.mp3",
  // },
  // {
  //   word: "panax",
  //   audio: "/audios/panax.mp3",
  // },
  // {
  //   word: "bardeia",
  //   audio: "/audios/bardeia.mp3",
  // },
  // {
  //   word: "pacotinho",
  //   audio: "/audios/pacotinho.mp3",
  // },
  // {
  //   word: "kinaile",
  //   audio: "/audios/kinaile.mp3",
  // },
  // {
  //   word: "wy",
  //   audio: "/audios/wy.mp3",
  // },
  // {
  //   word: "wey",
  //   audio: "/audios/wey.mp3",
  // },
  // {
  //   word: "pila doce",
  //   audio: "/audios/pila doce.mp3",
  // },
  // {
  //   word: "bungle bang",
  //   audio: "/audios/bungle bang.mp3",
  // },
  // {
  //   word: "colabacardi",
  //   audio: "/audios/colabacardi.mp3",
  // },
  // {
  //   word: "seguilhão",
  //   audio: "/audios/seguilhão.mp3",
  // },
  // {
  //   word: "puto",
  //   audio: "/audios/puto.mp3",
  // },
  // {
  //   word: "calção do pelé",
  //   audio: "/audios/calção do pelé.mp3",
  // },
  // {
  //   word: "pin puk",
  //   audio: "/audios/pin puk.mp3",
  // },
  // {
  //   word: "kikonda",
  //   audio: "/audios/kikonda.mp3",
  // },
  // {
  //   word: "bolacha",
  //   audio: "/audios/bolacha.mp3",
  // },
  // {
  //   word: "naina",
  //   audio: "/audios/naina.mp3",
  // },
  // {
  //   word: "placa",
  //   audio: "/audios/placa.mp3",
  // },
  // {
  //   word: "maica",
  //   audio: "/audios/maica.mp3",
  // },
  // {
  //   word: "bokuar",
  //   audio: "/audios/bokuar.mp3",
  // },
  // {
  //   word: "atrapick",
  //   audio: "/audios/atrapick.mp3",
  // },
  // {
  //   word: "banzelar",
  //   audio: "/audios/banzelar.mp3",
  // },
  // {
  //   word: "azimbora",
  //   audio: "/audios/azimbora.mp3",
  // },
  // {
  //   word: "kamone",
  //   audio: "/audios/kamone.mp3",
  // },
  // {
  //   word: "sabalar",
  //   audio: "/audios/sabalar.mp3",
  // },
  // {
  //   word: "conscici",
  //   audio: "/audios/conscici.mp3",
  // },
  // {
  //   word: "mamelar",
  //   audio: "/audios/mamelar.mp3",
  // },
  // {
  //   word: "pausar",
  //   audio: "/audios/pausar.mp3",
  // },
  // {
  //   word: "turanha",
  //   audio: "/audios/turanha.mp3",
  // },
  // {
  //   word: "estalo",
  //   audio: "/audios/estalo.mp3",
  // },
  // {
  //   word: "scarrar",
  //   audio: "/audios/scarrar.mp3",
  // },
  // {
  //   word: "mafar",
  //   audio: "/audios/mafar.mp3",
  // },
  // {
  //   word: "tchimpar",
  //   audio: "/audios/tchimpar.mp3",
  // },
  // {
  //   word: "numa",
  //   audio: "/audios/numa.mp3",
  // },
  // {
  //   word: "numaia",
  //   audio: "/audios/numaia.mp3",
  // },
  // {
  //   word: "yha",
  //   audio: "/audios/yha.mp3",
  // },
  // {
  //   word: "curú",
  //   audio: "/audios/curú.mp3",
  // },
  // {
  //   word: "pilhar",
  //   audio: "/audios/pilhar.mp3",
  // },
  // {
  //   word: "nguesso",
  //   audio: "/audios/nguesso.mp3",
  // },
  // {
  //   word: "cawisso",
  //   audio: "/audios/cawisso.mp3",
  // },
  // {
  //   word: "debandado",
  //   audio: "/audios/debandado.mp3",
  // },
  // {
  //   word: "malaike",
  //   audio: "/audios/malaike.mp3",
  // },
  // {
  //   word: "pilha",
  //   audio: "/audios/pilha.mp3",
  // },
  // {
  //   word: "cazola",
  //   audio: "/audios/cazola.mp3",
  // },
  // {
  //   word: "pilhante",
  //   audio: "/audios/pilhante.mp3",
  // },
  // {
  //   word: "ansudo",
  //   audio: "/audios/ansudo.mp3",
  // },
  // {
  //   word: "ngunga",
  //   audio: "/audios/ngunga.mp3",
  // },
  // {
  //   word: "vunga",
  //   audio: "/audios/vunga.mp3",
  // },
  // {
  //   word: "yunguidi",
  //   audio: "/audios/yunguidi.mp3",
  // },
  // {
  //   word: "tchabu",
  //   audio: "/audios/tchabu.mp3",
  // },
  // {
  //   word: "crecretché",
  //   audio: "/audios/crecretché.mp3",
  // },
  // {
  //   word: "litana",
  //   audio: "/audios/litana.mp3",
  // },
  // {
  //   word: "ngwami",
  //   audio: "/audios/ngwami.mp3",
  // },
  // {
  //   word: "gamar",
  //   audio: "/audios/gamar.mp3",
  // },
  // {
  //   word: "pinar",
  //   audio: "/audios/pinar.mp3",
  // },
  // {
  //   word: "pis pis",
  //   audio: "/audios/pis pis.mp3",
  // },
  // {
  //   word: "monglas",
  //   audio: "/audios/monglas.mp3",
  // },
  // {
  //   word: "disparatar",
  //   audio: "/audios/disparatar.mp3",
  // },
  // {
  //   word: "galheta",
  //   audio: "/audios/galheta.mp3",
  // },
  // {
  //   word: "furuto",
  //   audio: "/audios/furuto.mp3",
  // },
  // {
  //   word: "népias",
  //   audio: "/audios/népias.mp3",
  // },
  // {
  //   word: "rabão",
  //   audio: "/audios/rabão.mp3",
  // },
  // {
  //   word: "tirar rabão",
  //   audio: "/audios/tirar rabão.mp3",
  // },
  // {
  //   word: "pilota",
  //   audio: "/audios/pilota.mp3",
  // },
  // {
  //   word: "guedelha",
  //   audio: "/audios/guedelha.mp3",
  // },
  // {
  //   word: "pentelho",
  //   audio: "/audios/pentelho.mp3",
  // },
  // {
  //   word: "zaranza",
  //   audio: "/audios/zaranza.mp3",
  // },
  // {
  //   word: "mirlar",
  //   audio: "/audios/mirlar.mp3",
  // },
  // {
  //   word: "drone",
  //   audio: "/audios/drone.mp3",
  // },
  // {
  //   word: "campar",
  //   audio: "/audios/campar.mp3",
  // },
  // {
  //   word: "kima",
  //   audio: "/audios/kima.mp3",
  // },
  // {
  //   word: "yuki",
  //   audio: "/audios/yuki.mp3",
  // },
  // {
  //   word: "skinny",
  //   audio: "/audios/skinny.mp3",
  // },
  // {
  //   word: "apelido",
  //   audio: "/audios/apelido.mp3",
  // },
  // {
  //   word: "pepsodente",
  //   audio: "/audios/pepsodente.mp3",
  // },
  // {
  //   word: "tambi",
  //   audio: "/audios/tambi.mp3",
  // },
  // {
  //   word: "quadrar",
  //   audio: "/audios/quadrar.mp3",
  // },
  // {
  //   word: "pambaleiro",
  //   audio: "/audios/pambaleiro.mp3",
  // },
  // {
  //   word: "bizar",
  //   audio: "/audios/bizar.mp3",
  // },
  // {
  //   word: "fofar",
  //   audio: "/audios/fofar.mp3",
  // },
  // {
  //   word: "tija",
  //   audio: "/audios/tija.mp3",
  // },
  // {
  //   word: "coração de casa",
  //   audio: "/audios/coração de casa.mp3",
  // },
  // {
  //   word: "sapupu",
  //   audio: "/audios/sapupu.mp3",
  // },
  // {
  //   word: "da fonte",
  //   audio: "/audios/da fonte.mp3",
  // },
  // {
  //   word: "txobolar",
  //   audio: "/audios/txobolar.mp3",
  // },
  // {
  //   word: "fatigar",
  //   audio: "/audios/fatigar.mp3",
  // },
  // {
  //   word: "fatigado",
  //   audio: "/audios/fatigado.mp3",
  // },
  // {
  //   word: "pipocar",
  //   audio: "/audios/pipocar.mp3",
  // },
  // {
  //   word: "bizante",
  //   audio: "/audios/bizante.mp3",
  // },
  // {
  //   word: "palé",
  //   audio: "/audios/palé.mp3",
  // },
  // {
  //   word: "baba",
  //   audio: "/audios/baba.mp3",
  // },
  // {
  //   word: "biva",
  //   audio: "/audios/biva.mp3",
  // },
  // {
  //   word: "sucupira",
  //   audio: "/audios/sucupira.mp3",
  // },
  // {
  //   word: "cassule",
  //   audio: "/audios/cassule.mp3",
  // },
  // {
  //   word: "abater",
  //   audio: "/audios/abater.mp3",
  // },
  // {
  //   word: "papar",
  //   audio: "/audios/papar.mp3",
  // },
  // {
  //   word: "cunar",
  //   audio: "/audios/cunar.mp3",
  // },
  // {
  //   word: "bulangiu",
  //   audio: "/audios/bulangiu.mp3",
  // },
  // {
  //   word: "kule",
  //   audio: "/audios/kule.mp3",
  // },
  // {
  //   word: "reto",
  //   audio: "/audios/reto.mp3",
  // },
  // {
  //   word: "boicote",
  //   audio: "/audios/boicote.mp3",
  // },
  // {
  //   word: "boicotar",
  //   audio: "/audios/boicotar.mp3",
  // },
  // {
  //   word: "tapado",
  //   audio: "/audios/tapado.mp3",
  // },
  // {
  //   word: "lamparina",
  //   audio: "/audios/lamparina.mp3",
  // },
  // {
  //   word: "bofatada",
  //   audio: "/audios/bofatada.mp3",
  // },
  // {
  //   word: "bofa",
  //   audio: "/audios/bofa.mp3",
  // },
  // {
  //   word: "paneleiro",
  //   audio: "/audios/paneleiro.mp3",
  // },
  // {
  //   word: "mestre",
  //   audio: "/audios/mestre.mp3",
  // },
  // {
  //   word: "sosó",
  //   audio: "/audios/sosó.mp3",
  // },
  // {
  //   word: "panke",
  //   audio: "/audios/panke.mp3",
  // },
  // {
  //   word: "rato",
  //   audio: "/audios/rato.mp3",
  // },
  // {
  //   word: "panicar",
  //   audio: "/audios/panicar.mp3",
  // },
  // {
  //   word: "pânico",
  //   audio: "/audios/pânico.mp3",
  // },
  // {
  //   word: "disflizar",
  //   audio: "/audios/disflizar.mp3",
  // },
  // {
  //   word: "facar",
  //   audio: "/audios/facar.mp3",
  // },
  // {
  //   word: "ferrar",
  //   audio: "/audios/ferrar.mp3",
  // },
  // {
  //   word: "vida de grupo",
  //   audio: "/audios/vida de grupo.mp3",
  // },
  // {
  //   word: "bibeira",
  //   audio: "/audios/bibeira.mp3",
  // },
  // {
  //   word: "tezudo",
  //   audio: "/audios/tezudo.mp3",
  // },
  // {
  //   word: "embroksitudiu",
  //   audio: "/audios/embroksitudiu.mp3",
  // },
  // {
  //   word: "texas",
  //   audio: "/audios/texas.mp3",
  // },
  // {
  //   word: "murrão",
  //   audio: "/audios/murrão.mp3",
  // },
  // {
  //   word: "soltar",
  //   audio: "/audios/soltar.mp3",
  // },
  // {
  //   word: "soltura",
  //   audio: "/audios/soltura.mp3",
  // },
  // {
  //   word: "beksi",
  //   audio: "/audios/beksi.mp3",
  // },
  // {
  //   word: "nganzado",
  //   audio: "/audios/nganzado.mp3",
  // },
  // {
  //   word: "dado",
  //   audio: "/audios/dado.mp3",
  // },
  // {
  //   word: "fumado",
  //   audio: "/audios/fumado.mp3",
  // },
  // {
  //   word: "lamento",
  //   audio: "/audios/lamento.mp3",
  // },
  // {
  //   word: "dúnia",
  //   audio: "/audios/dúnia.mp3",
  // },
  // {
  //   word: "dúnia",
  //   audio: "/audios/dúnia.mp3",
  // },
  // {
  //   word: "djoba",
  //   audio: "/audios/djoba.mp3",
  // },
  // {
  //   word: "djobado",
  //   audio: "/audios/djobado.mp3",
  // },
  // {
  //   word: "diogo",
  //   audio: "/audios/diogo.mp3",
  // },
  // {
  //   word: "diogar",
  //   audio: "/audios/diogar.mp3",
  // },
  // {
  //   word: "roleta",
  //   audio: "/audios/roleta.mp3",
  // },
  // {
  //   word: "tala",
  //   audio: "/audios/tala.mp3",
  // },
  // {
  //   word: "giba",
  //   audio: "/audios/giba.mp3",
  // },
  // {
  //   word: "chodó",
  //   audio: "/audios/chodó.mp3",
  // },
  // {
  //   word: "fotar",
  //   audio: "/audios/fotar.mp3",
  // },
  // {
  //   word: "nhempá",
  //   audio: "/audios/nhempá.mp3",
  // },
  // {
  //   word: "matador",
  //   audio: "/audios/matador.mp3",
  // },
  // {
  //   word: "safoda",
  //   audio: "/audios/safoda.mp3",
  // },
  // {
  //   word: "kamabatela",
  //   audio: "/audios/kamabatela.mp3",
  // },
  // {
  //   word: "ingomblock",
  //   audio: "/audios/ingomblock.mp3",
  // },
  // {
  //   word: "zengá",
  //   audio: "/audios/zengá.mp3",
  // },
  // {
  //   word: "tarú",
  //   audio: "/audios/tarú.mp3",
  // },
  // {
  //   word: "mirla",
  //   audio: "/audios/mirla.mp3",
  // },
  // {
  //   word: "banhar",
  //   audio: "/audios/banhar.mp3",
  // },
  // {
  //   word: "garantia",
  //   audio: "/audios/garantia.mp3",
  // },
  // {
  //   word: "tentén",
  //   audio: "/audios/tentén.mp3",
  // },
  // {
  //   word: "faite",
  //   audio: "/audios/faite.mp3",
  // },
  // {
  //   word: "leguado",
  //   audio: "/audios/leguado.mp3",
  // },
  // {
  //   word: "légua",
  //   audio: "/audios/légua.mp3",
  // },
  // {
  //   word: "boa noite cinderela",
  //   audio: "/audios/boa noite cinderela.mp3",
  // },
  // {
  //   word: "jolamiongo",
  //   audio: "/audios/jolamiongo.mp3",
  // },
  // {
  //   word: "pau de cabinda",
  //   audio: "/audios/pau de cabinda.mp3",
  // },
  // {
  //   word: "mbeta",
  //   audio: "/audios/mbeta.mp3",
  // },
  // {
  //   word: "levar ovo",
  //   audio: "/audios/levar ovo.mp3",
  // },
  // {
  //   word: "pausado",
  //   audio: "/audios/pausado.mp3",
  // },
  // {
  //   word: "xepa",
  //   audio: "/audios/xepa.mp3",
  // },
  // {
  //   word: "biznar",
  //   audio: "/audios/biznar.mp3",
  // },
  // {
  //   word: "tsitsa",
  //   audio: "/audios/tsitsa.mp3",
  // },
  // {
  //   word: "yaba",
  //   audio: "/audios/yaba.mp3",
  // },
  // {
  //   word: "funge",
  //   audio: "/audios/funge.mp3",
  // },
  // {
  //   word: "xocotona",
  //   audio: "/audios/xocotona.mp3",
  // },
  // {
  //   word: "xocoteiro",
  //   audio: "/audios/xocoteiro.mp3",
  // },
  // {
  //   word: "achas achas",
  //   audio: "/audios/achas achas.mp3",
  // },
  // {
  //   word: "cossar",
  //   audio: "/audios/cossar.mp3",
  // },
  // {
  //   word: "cossado",
  //   audio: "/audios/cossado.mp3",
  // },
  // {
  //   word: "milindroso",
  //   audio: "/audios/milindroso.mp3",
  // },
  // {
  //   word: "bade",
  //   audio: "/audios/bade.mp3",
  // },
  // {
  //   word: "de botão",
  //   audio: "/audios/de botão.mp3",
  // },
  // {
  //   word: "metucha",
  //   audio: "/audios/metucha.mp3",
  // },
  // {
  //   word: "bumbado",
  //   audio: "/audios/bumbado.mp3",
  // },
  // {
  //   word: "maike",
  //   audio: "/audios/maike.mp3",
  // },
  // {
  //   word: "cú",
  //   audio: "/audios/cú.mp3",
  // },
  // {
  //   word: "caché",
  //   audio: "/audios/caché.mp3",
  // },
  // {
  //   word: "galo",
  //   audio: "/audios/galo.mp3",
  // },
  // {
  //   word: "frunco",
  //   audio: "/audios/frunco.mp3",
  // },
  // {
  //   word: "pregar",
  //   audio: "/audios/pregar.mp3",
  // },
  // {
  //   word: "lonango",
  //   audio: "/audios/lonango.mp3",
  // },
  // {
  //   word: "bikini",
  //   audio: "/audios/bikini.mp3",
  // },
  // {
  //   word: "carololo",
  //   audio: "/audios/carololo.mp3",
  // },
  // {
  //   word: "corololo",
  //   audio: "/audios/corololo.mp3",
  // },
  // {
  //   word: "mele",
  //   audio: "/audios/mele.mp3",
  // },
  // {
  //   word: "guita",
  //   audio: "/audios/guita.mp3",
  // },
  // {
  //   word: "paksi",
  //   audio: "/audios/paksi.mp3",
  // },
  // {
  //   word: "rapar",
  //   audio: "/audios/rapar.mp3",
  // },
  // {
  //   word: "desenho",
  //   audio: "/audios/desenho.mp3",
  // },
  // {
  //   word: "tango",
  //   audio: "/audios/tango.mp3",
  // },
  // {
  //   word: "balazo",
  //   audio: "/audios/balazo.mp3",
  // },
  // {
  //   word: "tanga",
  //   audio: "/audios/tanga.mp3",
  // },
  // {
  //   word: "d4",
  //   audio: "/audios/d4.mp3",
  // },
  // {
  //   word: "brincar de papá e mamá",
  //   audio: "/audios/brincar de papá e mamá.mp3",
  // },
  // {
  //   word: "rompimento",
  //   audio: "/audios/rompimento.mp3",
  // },
  // {
  //   word: "catar",
  //   audio: "/audios/catar.mp3",
  // },
  // {
  //   word: "rotora",
  //   audio: "/audios/rotora.mp3",
  // },
  // {
  //   word: "espumar",
  //   audio: "/audios/espumar.mp3",
  // },
  // {
  //   word: "mafiar",
  //   audio: "/audios/mafiar.mp3",
  // },
  // {
  //   word: "artilhar",
  //   audio: "/audios/artilhar.mp3",
  // },
  // {
  //   word: "cartar água",
  //   audio: "/audios/cartar água.mp3",
  // },
  // {
  //   word: "bagageiro",
  //   audio: "/audios/bagageiro.mp3",
  // },
  // {
  //   word: "paka",
  //   audio: "/audios/paka.mp3",
  // },
  // {
  //   word: "muniki",
  //   audio: "/audios/muniki.mp3",
  // },
  // {
  //   word: "kadiapata",
  //   audio: "/audios/kadiapata.mp3",
  // },
  // {
  //   word: "descomprimir",
  //   audio: "/audios/descomprimir.mp3",
  // },
  // {
  //   word: "gota",
  //   audio: "/audios/gota.mp3",
  // },
  // {
  //   word: "taxinho",
  //   audio: "/audios/taxinho.mp3",
  // },
  // {
  //   word: "pimpão",
  //   audio: "/audios/pimpão.mp3",
  // },
  // {
  //   word: "katubaku",
  //   audio: "/audios/katubaku.mp3",
  // },
  // {
  //   word: "tabariu",
  //   audio: "/audios/tabariu.mp3",
  // },
  // {
  //   word: "xaxautumba",
  //   audio: "/audios/xaxautumba.mp3",
  // },
  // {
  //   word: "barai",
  //   audio: "/audios/barai.mp3",
  // },
  // {
  //   word: "tutano",
  //   audio: "/audios/tutano.mp3",
  // },
  // {
  //   word: "aparecidor",
  //   audio: "/audios/aparecidor.mp3",
  // },
  // {
  //   word: "bodogan",
  //   audio: "/audios/bodogan.mp3",
  // },
  // {
  //   word: "ule",
  //   audio: "/audios/ule.mp3",
  // },
  // {
  //   word: "tchuco",
  //   audio: "/audios/tchuco.mp3",
  // },
  // {
  //   word: "tantan",
  //   audio: "/audios/tantan.mp3",
  // },
  // {
  //   word: "bolado",
  //   audio: "/audios/bolado.mp3",
  // },
  // {
  //   word: "lombucho",
  //   audio: "/audios/lombucho.mp3",
  // },
  // {
  //   word: "guira",
  //   audio: "/audios/guira.mp3",
  // },
  // {
  //   word: "congelar",
  //   audio: "/audios/congelar.mp3",
  // },
  // {
  //   word: "embarrar",
  //   audio: "/audios/embarrar.mp3",
  // },
  // {
  //   word: "tábua",
  //   audio: "/audios/tábua.mp3",
  // },
  // {
  //   word: "tabuado",
  //   audio: "/audios/tabuado.mp3",
  // },
  // {
  //   word: "popolar",
  //   audio: "/audios/popolar.mp3",
  // },
  // {
  //   word: "pagante",
  //   audio: "/audios/pagante.mp3",
  // },
  // {
  //   word: "xaramapetxe",
  //   audio: "/audios/xaramapetxe.mp3",
  // },
  // {
  //   word: "diarrumba",
  //   audio: "/audios/diarrumba.mp3",
  // },
  // {
  //   word: "bafo",
  //   audio: "/audios/bafo.mp3",
  // },
  // {
  //   word: "kibuzo",
  //   audio: "/audios/kibuzo.mp3",
  // },

  //   {
  //     word: "brugo",
  //     audio: "/audios/brugo.mp3"
  //   },
  //   {
  //     word: "fununar",
  //     audio: "/audios/fununar.mp3"
  //   },
  //   {
  //     word: "melaúla",
  //     audio: "/audios/melaula.mp3"
  //   },
  //   {
  //     word: "vavata",
  //     audio: "/audios/vavata.mp3"
  //   },
  //   {
  //     word: "bumbar poster",
  //     audio: "/audios/numbar_poster.mp3"
  //   },
  //   {
  //     word: "quadradinho",
  //     audio: "/audios/quadradinho.mp3"
  //   },
  //   {
  //     word: "bumbo",
  //     audio: "/audios/bumbo.mp3"
  //   },
  //   {
  //     word: "miké miké",
  //     audio: "/audios/mike_mike.mp3"
  //   },
  //   {
  //     word: "cobra",
  //     audio: "/audios/cobra.mp3"
  //   },
  //   {
  //     word: "kimbelekieta",
  //     audio: "/audios/kimbelekieta.mp3"
  //   },
  //   {
  //     word: "ficar no show",
  //     audio: "/audios/ficar_no_show.mp3"
  //   },
  //   {
  //     word: "promaika",
  //     audio: "/audios/promaika.mp3"
  //   },
  //   {
  //     word: "caboco",
  //     audio: "/audios/caboco.mp3"
  //   },
  //   {
  //     word: "catronga",
  //     audio: "/audios/catronga.mp3"
  //   },
  //   {
  //     word: "massambissambi",
  //     audio: "/audios/massambissambi.mp3"
  //   },
  //   {
  //     word: "dar",
  //     audio: "/audios/dar.mp3"
  //   },
  //     word: "mekako",
  //     audio: "/audios/mekako.mp3"
  //   },
  //   {
  //     word: "floriado",
  //     audio: "/audios/floriado.mp3"
  //   },
  //   {
  //     word: "magala",
  //     audio: "/audios/magala.mp3"
  //   },
  //{
  //     word: "dizumba",
  //     audio: "/audios/dizumba.mp3"
  //   },
];
