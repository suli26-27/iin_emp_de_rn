import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import { useEffect, useState } from 'react'

const url = 'http://localhost:8000/api/employees'

const Separator = () => <View style={{ height: 5, backgroundColor: 'gray' }} />

const Body = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url)
        const result = await response.json()
        setEmployees(result.data)
      } catch (error) {
        setError(error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <View>
        <ActivityIndicator />
        <Text>Loading...</Text>
      </View>
    )
  }

  if (error) {
    return (<View><Text>Error: {error.message}</Text></View>)
  }

  return (
    <View>
      <FlatList
        data={employees}
        renderItem={({ item }) => <Text>{item.name}</Text>}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={Separator}
      />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({})