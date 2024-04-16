import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Dimensions, KeyboardAvoidingView, Platform, ImageBackground } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import instance from '../../axiosConfig';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

const ClassScreen = ({ route }) => {
  const { classRoom } = route.params;
  const [posts, setPosts] = useState([]);
  const [commentTexts, setCommentTexts] = useState({});
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editedCommentText, setEditedCommentText] = useState('');
  const [expandedPosts, setExpandedPosts] = useState({});
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    console.log(classRoom);
    fetchUserId();
    setPosts(classRoom.posts);
    initializeCommentTexts();
  }, []);

  const fetchUserId = async () => {
    try {
      const userDataJson = await AsyncStorage.getItem('userData');
      if (userDataJson !== null) {
        const userDataObject = JSON.parse(userDataJson);
        setUserId(userDataObject.idUser);
      } else {
        console.log('userData is null');
      }
    } catch (error) {
      console.error('Error fetching user ID:', error.message);
    }
  };

  const initializeCommentTexts = () => {
    const initialCommentTexts = {};
    posts.forEach((post) => {
      initialCommentTexts[post.id] = '';
    });
    setCommentTexts(initialCommentTexts);
  };

  const toggleExpanded = (postId) => {
    setExpandedPosts((prevState) => ({
      ...prevState,
      [postId]: !prevState[postId],
    }));
  };

  const handleAddComment = async (postId) => {
    const newComment = {
      user_id: userId,
      commentaire: commentTexts[postId],
      post_id: postId.toString(),
    };

    try {
      const response = await instance.post('/commentaires', newComment);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Comment added successfully.',
      });
      const addedComment = response.data.data;
      setPosts((prevPosts) =>
        prevPosts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              commentaires: [...post.commentaires, addedComment],
            };
          }
          return post;
        })
      );
      setCommentTexts((prevCommentTexts) => ({
        ...prevCommentTexts,
        [postId]: '',
      }));
    } catch (error) {
      console.error('Error adding comment:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to add comment. Please try again.',
      });
    }
  };

  const handleEdit = async (commentId, updatedCommentText) => {
    const updatedComment = {
      commentaire: updatedCommentText,
    };

    try {
      const response = await instance.put(`/commentaires/${commentId}`, updatedComment);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Comment updated successfully.',
      });
      const updatedCommentData = response.data.data;
      setPosts((prevPosts) =>
        prevPosts.map((post) => ({
          ...post,
          commentaires: post.commentaires.map((comment) =>
            comment.id === commentId ? updatedCommentData : comment
          ),
        }))
      );
      setEditingCommentId(null);
      setEditedCommentText('');
    } catch (error) {
      console.error('Error updating comment:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to update comment. Please try again.',
      });
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await instance.delete(`/commentaires/${commentId}`);
      setPosts((prevPosts) =>
        prevPosts.map((post) => ({
          ...post,
          commentaires: post.commentaires.filter((comment) => comment.id !== commentId),
        }))
      );
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Comment deleted successfully.',
      });
    } catch (error) {
      console.error('Error deleting comment:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to delete comment. Please try again.',
      });
    }
  };

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', options);
  };

  const enableEdit = (commentId, commentText) => {
    setEditingCommentId(commentId);
    setEditedCommentText(commentText);
  };

  const cancelEdit = () => {
    setEditingCommentId(null);
    setEditedCommentText('');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>


        {/* <Image source={{ uri: classRoom.image }} style={styles.classRoomImage} />
        <Text style={styles.text1}>{classRoom.element.name}</Text> */}

        
        <View style={styles.containerImg}>
      <Image source={{ uri: classRoom.image }} style={styles.classRoomImage} />
      <View style={styles.textContainer}>
        <Text style={styles.text1}>{classRoom.element.name}</Text>
      </View>
    </View>

        {posts.map((post) => (
          <View key={post.id} style={styles.postContainer}>
            <View style={styles.postHeader}>
              <Image source={{ uri: classRoom.element.professeurs[0].image }} style={styles.postUserImage} />
            
              <View>
                <Text style={styles.postUserName}>{classRoom.element.professeurs[0].name}</Text>
                <Text style={styles.postDate}>{formatDate(post.date)}</Text>
              </View>
            </View>
            <Text style={styles.postContent}>{post.content}</Text>
            <TouchableOpacity onPress={() => toggleExpanded(post.id)}>
              <Text style={styles.commentToggle}>
                {expandedPosts[post.id] ? 'Hide Comments' : `${post.commentaires.length} Comments`}
              </Text>
            </TouchableOpacity>

            {expandedPosts[post.id] &&
              post.commentaires.map((comment) => (
                <View key={comment.id} style={styles.commentContainer}>
                  <View style={styles.commentHeader}>
                    <Image source={{ uri: comment.user.image }} style={styles.commentUserImage} />
                    <Text style={styles.commentUserName}>{comment.user.name}</Text>
                    <Text style={styles.commentDate}>{formatDate(comment.date)}</Text>
                   <View style={{flex:1,alignItems:"flex-end"}} >  
                   {userId === comment.user.id && (
                      <View style={styles.commentActions}>
                        <TouchableOpacity onPress={() => enableEdit(comment.id, comment.commentaire)}>
                          <MaterialCommunityIcons name="pencil" size={20} color="#042552" style={styles.commentActionIcon} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDelete(comment.id)}>
                          <MaterialCommunityIcons name="trash-can" size={20} color="red" style={styles.commentActionIcon} />
                        </TouchableOpacity>
                      </View>
                    )}
                   </View>
                  </View>
                  {editingCommentId === comment.id ? (
                    <View style={styles.editCommentContainer}>
                      <TextInput
                        style={styles.editCommentInput}
                        value={editedCommentText}
                        onChangeText={setEditedCommentText}
                        multiline
                      />
                      <View style={styles.editCommentButtons}>
                        <TouchableOpacity onPress={() => handleEdit(comment.id, editedCommentText)}>
                          <Text style={styles.editCommentButtonText}>Update</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={cancelEdit}>
                          <Text style={styles.cancelEditButtonText}>Cancel</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : (
                    <Text style={styles.commentText}>{comment.commentaire}</Text>
                  )}
                </View>
              ))}

            <View style={styles.commentInputContainer}>
              <TextInput
                style={styles.commentInput}
                placeholder="Add a comment..."
                value={commentTexts[post.id]}
                onChangeText={(text) =>
                  setCommentTexts((prev) => ({ ...prev, [post.id]: text }))
                }
                multiline
              />
              <TouchableOpacity style={styles.commentButton} onPress={() => handleAddComment(post.id)}>
                <Text style={styles.commentButtonText}>Post</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  containerImg: {
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  textContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    padding: 12,
  },
  text1: {
    fontSize: 20,
    fontWeight: 'bold',
    color:"black"
  },
  classRoomImage: {
    width: windowWidth - 20,
    height: undefined,
    aspectRatio: 2, 
    borderRadius: 10,
  },
  scrollView: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  postContainer: {
    marginBottom: 20,
    width: windowWidth - 20,
    borderWidth: 1,
    borderColor: '#042552',
    borderRadius: 10,
    padding: 10,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  postUserImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  postUserName: {
    fontWeight: 'bold',
  },
  postDate: {
    color: 'gray',
  },
  postContent: {
    marginBottom: 10,
  },
  commentToggle: {
    color: '#042552',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  commentContainer: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  commentUserImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
  },
  commentUserName: {
    fontWeight: 'bold',
    marginRight: 5,
  },
  commentDate: {
    color: 'gray',
  },
  commentText: {
    marginBottom: 5,
    lineHeight: 20,
  },
  commentActions: {
    flexDirection: 'row',
    marginTop: 5,
  },
  commentActionIcon: {
    marginRight: 10,
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 5,
    marginRight: 10,
    minHeight: 40,
  },
  commentButton: {
    padding: 10,
    backgroundColor: '#042552',
    borderRadius: 5,
  },
  commentButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  editCommentContainer: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 5,
  },
  editCommentInput: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 5,
    marginBottom: 5,
  },
  editCommentButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editCommentButtonText: {
    color: '#042552',
    marginRight: 10,
  },
  cancelEditButtonText: {
    color: 'red',
  },
});

export default ClassScreen;


