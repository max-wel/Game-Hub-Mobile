import tw from "twrnc";
import { Text, View } from 'react-native'

interface Props {
    score: number
}

const CriticScore = ({score}: Props) => {
    let scoreStyle = {bg: 'bg-green-200', fg: 'text-green-800'}
    if (score < 80) scoreStyle = {bg: 'bg-yellow-200', fg: 'text-yellow-800'}
  return (
    <View style={tw.style('py-1 px-2', scoreStyle.bg)}>
        <Text style={tw.style(scoreStyle.fg)}>{score}</Text>
    </View>
  )
}

export default CriticScore