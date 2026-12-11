import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import { useEffect, useState } from 'react'

const url = 'http://localhost:8000/api'

const Separator = () => <View style={{ height: 5, backgroundColor: 'gray' }} />
const EmployeeItem = ({ employee, positions }) => (
  <View style={styles.employeeItem}>
    <View>
      <Text style={styles.employeeName}>{employee.name}</Text>
      <View style={styles.employeeInfo}>
        <Text style={styles.employeePosition}>
          {positions.find((position) => 
            position.id === employee.positionId)?.name ?? 
            employee.positionId}
        </Text>
        <Text style={styles.dot}> • </Text>
        <Text style={styles.employeeCity}>{employee.city}</Text>
      </View>
    </View>
    <View style={styles.employeeSalary}>
      <Text style={styles.salaryValue}>{employee.salary}</Text>
      <Text style={styles.salaryCurrency}>LTC</Text>
    </View>

  </View>
)

const Body = () => {
  const [employees, setEmployees] = useState([])
  const [positions, setPositions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(url + '/employees')
        const result = await response.json()
        setEmployees(result.data)
      } catch (error) {
        setError(error)
      } finally {
        setLoading(false)
      }
    }
    fetchEmployees()
    const fetchPositions = async () => {
      try {
        setLoading(true)
        const response = await fetch(url + '/positions')
        const result = await response.json()
        setPositions(result.data)
        console.log('Positions:', result.data)
      } catch (error) {
        setError(error)
      } finally {
        setLoading(false)
      }
    }
    fetchPositions()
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
        renderItem={({ item }) => <EmployeeItem employee={item} positions={positions} />}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={Separator}
      />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
  employeeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  employeeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  employeeSalary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    padding: 10,
  },
  employeeName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  employeePosition: {
    fontSize: 16,
    color: 'dodgerblue',
  },
  dot: {
    fontSize: 20,
    color: 'gray',
  },
  employeeCity: {
    fontSize: 16,
    color: 'gray',
  },
  salaryValue: {
    fontSize: 20,
  },
  salaryCurrency: {
    fontSize: 16,
  }
})