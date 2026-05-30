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
  name: string
}

export type LocalFeature = Feature<
  Geometry,
  LocalProperties
> 

export type MeuGeoJSON = FeatureCollection<
  Geometry,
  LocalProperties
>

//* Tipagem do GeoJson
const estacionamentoData = estacionamento as MeuGeoJSON
const cursosData = cursos as MeuGeoJSON
const bicicletarioData = bicicletario as MeuGeoJSON
const blocosNovosData = blocosNovos as MeuGeoJSON
const labsData = labs as MeuGeoJSON
const paradasOnibusData = paradasOnibus as MeuGeoJSON
const pracasData = pracas as MeuGeoJSON
const unifapAreaData = unifapArea as MeuGeoJSON
const salasDeAulaData = salasDeAula as MeuGeoJSON
const atendimentoPublicoData = atendimentoPublico as MeuGeoJSON
const restauranteData = restaurante as MeuGeoJSON
const prediosAdmData = prediosAdm as MeuGeoJSON
const labsEOutrosData = labsEOutros as MeuGeoJSON

const allFeatures: LocalFeature[] = [
  ...estacionamentoData.features,
  ...cursosData.features,
  ...bicicletarioData.features,
  ...blocosNovosData.features,
  ...labsData.features,
  ...paradasOnibusData.features,
  ...pracasData.features,
  ...unifapAreaData.features,
  ...salasDeAulaData.features,
  ...atendimentoPublicoData.features,
  ...restauranteData.features,
  ...prediosAdmData.features,
  ...labsEOutrosData.features,
]

export const allDataMap: MeuGeoJSON = {
  type: "FeatureCollection",
  features: allFeatures
}