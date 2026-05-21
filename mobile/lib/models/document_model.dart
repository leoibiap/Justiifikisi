import 'package:cloud_firestore/cloud_firestore.dart';

class LegalDocument {
  final String id;
  final String title;
  final String content;
  final String type;
  final DateTime createdAt;
  final String userId;

  LegalDocument({
    required this.id,
    required this.title,
    required this.content,
    required this.type,
    required this.createdAt,
    required this.userId,
  });

  factory LegalDocument.fromFirestore(DocumentSnapshot doc) {
    Map data = doc.data() as Map;
    return LegalDocument(
      id: doc.id,
      title: data['title'] ?? '',
      content: data['content'] ?? '',
      type: data['type'] ?? 'Geral',
      createdAt: (data['createdAt'] as Timestamp).toDate(),
      userId: data['userId'] ?? '',
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'title': title,
      'content': content,
      'type': type,
      'createdAt': Timestamp.fromDate(createdAt),
      'userId': userId,
    };
  }
}
