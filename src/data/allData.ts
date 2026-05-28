import estacionamento from './Estacionamentos.json'
import cursos from './cursos_de_graduacao.json'
import bicicletario from './Bicicletário.json'
import blocosNovos from './Blobos-novos.json'
import labs from './labs-unifap.json'
import paradasOnibus from './paradas-onibus.json'
import pracas from './praças.json'
import unifapArea from './UNIFAP-AREA.json'
import salasDeAula from './blocos_sala_de_aula.json'
import atendimentoPublico from './atendimento_ao_publico.json'
import restaurante from './restaurantes-lanchonete.json'
import prediosAdm from './predios_administrativos.json'
import labsEOutros from './labs_e_outros.json'

import type {
  Feature,
  FeatureCollection,
  Geometry
} from 'geojson'

export interface LocalProperties {
  nome: string
}

export type LocalFeature = Feature<
  Geometry,
  LocalProperties
>

export type MeuGeoJSON = FeatureCollection<
  Geometry,
  LocalProperties
>

const allFeatures: LocalFeature[] = [
  ...estacionamento.features,
  ...cursos.features,
  ...bicicletario.features,
  ...blocosNovos.features,
  ...labs.features,
  ...paradasOnibus.features,
  ...pracas.features,
  ...unifapArea.features,
  ...salasDeAula.features,
  ...atendimentoPublico.features,
  ...restaurante.features,
  ...prediosAdm.features,
  ...labsEOutros.features,
]

export const allDataMap: MeuGeoJSON = {
  type: "FeatureCollection",
  features: allFeatures
}