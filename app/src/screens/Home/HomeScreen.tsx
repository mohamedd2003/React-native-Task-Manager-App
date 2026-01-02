import { useTask } from "@/app/src/hooks/useTask";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import TaskList from "../../components/TaskList";

export default function HomeScreen() {
  const {
    task,
    setTask,
    tasks,
    handleAddTask,
    toggleTaskCompletion,
    deleteTask,
    confirmDelete,
    isModalVisible,
    setIsModalVisible,
    taskToDelete,
    setTaskToDelete,
    confirmEdit,
    isEditModalVisible,
    setIsEditModalVisible,
    updateTask,
    taskToEdit,
    setTaskToEdit
  } = useTask();



  return (
    <View className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 px-6 pt-10">

          {/* Header Section */}
          <View className="flex-row items-center justify-between mb-8">
            <View>
              <Text className="text-3xl font-extrabold text-slate-800">My Tasks</Text>
              <Text className="text-sm text-slate-500 font-medium mt-1">Goal for today</Text>
            </View>
            <View className="bg-[#ef2c1a] p-3 rounded-full">
              <FontAwesome5 name="clipboard-list" size={24} color="white" />
            </View>
          </View>

          {/* Input Card */}
          <View className="bg-white rounded-3xl p-6 shadow-md shadow-slate-200 border border-slate-100 mb-8">
            <View className="flex-row items-center gap-3 mb-4">
              <View className="bg-slate-100 p-2 rounded-lg">
                <Ionicons name="create-outline" size={20} color="#64748b" />
              </View>
              <Text className="text-lg font-bold text-slate-700">Add New Task</Text>
            </View>

            <TextInput
              placeholder="What needs to be done?"
              placeholderTextColor="#94a3b8"
              onChangeText={setTask}
              multiline
              value={task}
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 text-base min-h-[100px] mb-5"
              style={{ textAlignVertical: 'top' }}
            />

            <TouchableOpacity
              onPress={() => {
                handleAddTask(task)
              }}
              className="bg-[#ef2c1a] flex-row items-center justify-center p-4 rounded-xl shadow-lg shadow-blue-600/30 active:opacity-90">
              <Text className="text-white font-bold text-base mr-2">Create Task</Text>
              <Ionicons name="add-circle-outline" size={22} color="white" />
            </TouchableOpacity>
          </View>

          {/* Tasks List Section */}
          <TaskList
            tasks={tasks}
            toggleTaskCompletion={toggleTaskCompletion}
            confirmDelete={confirmDelete}
            deleteTask={deleteTask}
            isModalVisible={isModalVisible}
            setIsModalVisible={setIsModalVisible}
            taskToDelete={taskToDelete}
            setTaskToDelete={setTaskToDelete}
            confirmEdit={confirmEdit}
            isEditModalVisible={isEditModalVisible}
            setIsEditModalVisible={setIsEditModalVisible}
            updateTask={updateTask}
            taskToEdit={taskToEdit}
            setTaskToEdit={setTaskToEdit}
          />

        </View>
      </ScrollView>

    </View>
  );
}