import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Modal, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { TaskListProps } from "../types/tasks.types";

const TaskList: React.FC<TaskListProps> = React.memo(({
    tasks,
    toggleTaskCompletion,
    confirmDelete,
    deleteTask,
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
}) => {
    const pendingTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);

    // State for the edit input text
    const [editValue, setEditValue] = useState("");

    // Update editValue when taskToEdit changes
    useEffect(() => {
        if (taskToEdit) {
            setEditValue(taskToEdit.task);
        }
    }, [taskToEdit]);

    const handleDelete = () => {
        if (taskToDelete) {
            deleteTask(taskToDelete);
            setTaskToDelete(null);
            setIsModalVisible(false);
        }
    };

    const handleUpdate = () => {
        if (taskToEdit) {
            updateTask(taskToEdit.id, editValue);
        }
    };

    return (
        <View className="mb-8">
            {pendingTasks.length > 0 && (
                <>
                    <Text className="text-lg font-bold text-slate-800 mb-4">Pending Tasks ({pendingTasks.length})</Text>
                    {pendingTasks.map((item) => (
                        <View key={item.id} className="flex-row items-center bg-white p-4 rounded-2xl mb-3 shadow-sm border border-slate-100">
                            <TouchableOpacity onPress={() => toggleTaskCompletion(item.id)} className="mr-3">
                                <Ionicons name="ellipse-outline" size={24} color="#64748b" />
                            </TouchableOpacity>
                            <Text className="flex-1 text-slate-700 font-medium">{item.task}</Text>

                            <View className="flex-row items-center gap-1">
                                <TouchableOpacity onPress={() => confirmEdit(item)} className="p-2">
                                    <Ionicons name="create-outline" size={20} color="#64748b" />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => confirmDelete(item.id)} className="p-2">
                                    <Ionicons name="trash-outline" size={20} color="#ef2c1a" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </>
            )}

            {completedTasks.length > 0 && (
                <>
                    <Text className="text-lg font-bold text-slate-800 mb-4 mt-4">Completed Tasks ({completedTasks.length})</Text>
                    {completedTasks.map((item) => (
                        <View key={item.id} className="flex-row items-center bg-slate-100 p-4 rounded-2xl mb-3 border border-slate-200 opacity-60">
                            <TouchableOpacity onPress={() => toggleTaskCompletion(item.id)} className="mr-3">
                                <Ionicons name="checkmark-circle" size={24} color="#10b981" />
                            </TouchableOpacity>
                            <Text className="flex-1 text-slate-500 font-medium line-through">{item.task}</Text>

                            <View className="flex-row items-center gap-1">
                                <TouchableOpacity onPress={() => confirmEdit(item)} className="p-2">
                                    <Ionicons name="create-outline" size={20} color="#64748b" />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => confirmDelete(item.id)} className="p-2">
                                    <Ionicons name="trash-outline" size={20} color="#ef2c1a" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </>
            )}

            {tasks.length === 0 && (
                <View className="items-center justify-center mt-10 opacity-50">
                    <Ionicons name="leaf-outline" size={80} color="#cbd5e1" />
                    <Text className="text-slate-400 font-medium mt-4 text-center">No tasks found. Start your day productively!</Text>
                </View>
            )}

            {/* Delete Confirmation Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={isModalVisible}
                onRequestClose={() => setIsModalVisible(false)}
            >
                <Pressable
                    className="flex-1 bg-black/50 justify-center items-center px-6"
                    onPress={() => setIsModalVisible(false)}
                >
                    <Pressable
                        className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl"
                        onPress={(e) => e.stopPropagation()}
                    >
                        <View className="items-center mb-4">
                            <View className="bg-red-100 p-4 rounded-full mb-3">
                                <Ionicons name="alert-circle" size={32} color="#ef2c1a" />
                            </View>
                            <Text className="text-xl font-bold text-slate-800">Delete Task?</Text>
                            <Text className="text-slate-500 text-center mt-2 font-medium">
                                Are you sure you want to remove this task? This action cannot be undone.
                            </Text>
                        </View>

                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={() => setIsModalVisible(false)}
                                className="flex-1 bg-slate-100 py-4 rounded-xl active:bg-slate-200"
                            >
                                <Text className="text-slate-700 font-bold text-center text-base">Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleDelete}
                                className="flex-1 bg-[#ef2c1a] py-4 rounded-xl active:opacity-90"
                            >
                                <Text className="text-white font-bold text-center text-base">Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>

            {/* Edit Task Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={isEditModalVisible}
                onRequestClose={() => setIsEditModalVisible(false)}
            >
                <Pressable
                    className="flex-1 bg-black/50 justify-center items-center px-6"
                    onPress={() => setIsEditModalVisible(false)}
                >
                    <Pressable
                        className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl"
                        onPress={(e) => e.stopPropagation()}
                    >
                        <View className="items-center mb-4">
                            <View className="bg-[#ef2c1a] p-4 rounded-full mb-3">
                                <Ionicons name="create" size={32} color="#fff" />
                            </View>
                            <Text className="text-xl font-bold text-slate-800">Edit Task</Text>
                        </View>

                        <TextInput
                            value={editValue}
                            onChangeText={setEditValue}
                            multiline
                            className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 text-base min-h-[100px] mb-5"
                            style={{ textAlignVertical: 'top' }}
                        />

                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={() => setIsEditModalVisible(false)}
                                className="flex-1 bg-slate-100 py-4 rounded-xl active:bg-slate-200"
                            >
                                <Text className="text-slate-700 font-bold text-center text-base">Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleUpdate}
                                className="flex-1 bg-[#ef2c1a] py-4 rounded-xl active:opacity-90"
                            >
                                <Text className="text-white font-bold text-center text-base">Update</Text>
                            </TouchableOpacity>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
});

export default TaskList;
