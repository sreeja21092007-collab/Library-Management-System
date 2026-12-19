export interface FlutterSourceFile {
  path: string;
  group: 'Project' | 'Theme & Entry' | 'Models' | 'Database' | 'Services' | 'Widgets' | 'Screens' | 'Tests';
  content: string;
}

export const FLUTTER_CORE_FILES: FlutterSourceFile[] = [
  {
    path: 'pubspec.yaml',
    group: 'Project',
    content: `name: library_management_system
description: A modern Library Management System built with Flutter, Material Design 3, and local SQLite persistence.
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  sqflite: ^2.3.3+1
  path: ^1.9.0
  intl: ^0.19.0
  cupertino_icons: ^1.0.8

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0
  sqflite_common_ffi: ^2.3.3

flutter:
  uses-material-design: true
  assets:
    - assets/images/
`,
  },
  {
    path: 'README.md',
    group: 'Project',
    content: `# Library Management System (Flutter + SQLite)

A modern, offline-first Android mobile application developed with **Flutter**, **Dart**, **Material Design 3**, and **SQLite (\`sqflite\`)** for the VirtualWorks Internship evaluation.

## Project Objectives

- Simplify cataloging, updating, searching, and deleting books.
- Manage library member registrations and individual borrowing histories.
- Execute safe, transactional book issuing and returning workflows.
- Persist all records locally on the device using SQLite with zero cloud or Firebase dependencies.

## Features

- **Dashboard**: Real-time statistics (Total Books, Available Books, Borrowed Books, Total Members), quick actions, and recent transaction activity.
- **Book Management**: Add, edit, view details, delete with confirmation, sort alphabetically, filter by category/availability, and search by title, author, or ISBN.
- **Member Management**: Register, update, search, delete (blocked if active borrowings exist), and inspect individual borrowing history.
- **Issue & Return Transactions**: Atomic SQLite transactions decrement/increment \`available_copies\`, enforce \`0 <= available_copies <= total_copies\`, and prevent duplicate returns.
- **Borrowing History**: Color-coded ledger (Green: Returned, Navy/Blue: Borrowed, Orange: Overdue) sorted by latest transaction date.
- **Input Validation**: Mandatory fields, unique ISBN enforcement, publication year bounds, and copy count validation.

## Technology Stack

- **Frontend**: Flutter & Dart (Material Design 3)
- **Local Storage**: SQLite via \`sqflite\` + \`path\`
- **Date Formatting**: \`intl\`
- **Testing**: \`flutter_test\` + \`sqflite_common_ffi\`

## Database Schema

\`\`\`sql
CREATE TABLE books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  isbn TEXT UNIQUE NOT NULL,
  category TEXT,
  publisher TEXT,
  publication_year INTEGER,
  total_copies INTEGER NOT NULL CHECK(total_copies >= 1),
  available_copies INTEGER NOT NULL CHECK(available_copies >= 0 AND available_copies <= total_copies)
);

CREATE TABLE members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  department TEXT,
  registration_date TEXT NOT NULL
);

CREATE TABLE borrowings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  book_id INTEGER NOT NULL,
  member_id INTEGER NOT NULL,
  issue_date TEXT NOT NULL,
  due_date TEXT NOT NULL,
  return_date TEXT,
  status TEXT NOT NULL DEFAULT 'Borrowed',
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (member_id) REFERENCES members(id)
);
\`\`\`

## OOP & Architecture

- **Models (\`lib/models/\`)**: \`Book\`, \`Member\`, and \`Borrowing\` encapsulate entity fields with \`toMap()\`, \`fromMap()\`, and \`updateBook()\` helpers.
- **Database (\`lib/database/database_helper.dart\`)**: Singleton SQLite helper enforcing foreign keys (\`PRAGMA foreign_keys = ON\`), parameterized queries, and atomic transactions.
- **Services (\`lib/services/\`)**: \`BookService\`, \`MemberService\`, and \`BorrowingService\` separate validation and business logic from UI screens.
- **Theme & Widgets (\`lib/theme/\`, \`lib/widgets/\`)**: Reusable academic bookstore-inspired Material 3 styling and modular cards/inputs.

## Folder Structure

\`\`\`text
library_management_system/
├── lib/
│   ├── main.dart
│   ├── models/
│   │   ├── book.dart
│   │   ├── member.dart
│   │   └── borrowing.dart
│   ├── database/
│   │   └── database_helper.dart
│   ├── services/
│   │   ├── book_service.dart
│   │   ├── member_service.dart
│   │   └── borrowing_service.dart
│   ├── screens/
│   │   ├── dashboard_screen.dart
│   │   ├── books_screen.dart
│   │   ├── add_book_screen.dart
│   │   ├── book_details_screen.dart
│   │   ├── members_screen.dart
│   │   ├── add_member_screen.dart
│   │   ├── issue_book_screen.dart
│   │   ├── return_book_screen.dart
│   │   ├── borrowing_history_screen.dart
│   │   └── search_screen.dart
│   ├── widgets/
│   │   ├── book_card.dart
│   │   ├── member_card.dart
│   │   ├── dashboard_card.dart
│   │   └── custom_text_field.dart
│   └── theme/
│       └── app_theme.dart
├── test/
│   ├── book_service_test.dart
│   └── borrowing_service_test.dart
├── assets/
│   └── images/
├── pubspec.yaml
└── README.md
\`\`\`

## Setup & Installation

1. Install the [Flutter SDK](https://docs.flutter.dev/get-started/install) and Android Studio (with Android SDK & Command-line Tools).
2. Run \`flutter doctor\` to verify your environment.
3. Extract this project and run:
   \`\`\`bash
   flutter create . --org com.virtualworks.library
   flutter pub get
   \`\`\`
4. Connect an Android device or launch an emulator, then run:
   \`\`\`bash
   flutter run
   \`\`\`

## Running Tests

\`\`\`bash
flutter test
\`\`\`

## Building an Android APK

\`\`\`bash
flutter build apk --release
\`\`\`

Output APK location: \`build/app/outputs/flutter-apk/app-release.apk\`

## Future Enhancements

- Barcode / QR code ISBN scanning using device camera.
- Automated overdue reminders using local notifications.
- CSV / PDF reporting export from the device.
- Multi-branch shelf location tracking.
`,
  },
  {
    path: 'lib/theme/app_theme.dart',
    group: 'Theme & Entry',
    content: `import 'package:flutter/material.dart';

class AppTheme {
  static const Color primary = Color(0xFF263B55);
  static const Color secondary = Color(0xFF52796F);
  static const Color accent = Color(0xFFD4A373);
  static const Color background = Color(0xFFF6F5F1);
  static const Color card = Color(0xFFFFFFFF);
  static const Color text = Color(0xFF263238);
  static const Color success = Color(0xFF36A77A);
  static const Color warning = Color(0xFFE6A23C);
  static const Color error = Color(0xFFD9534F);

  static ThemeData get lightTheme {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: primary,
      primary: primary,
      secondary: secondary,
      tertiary: accent,
      surface: card,
      error: error,
      brightness: Brightness.light,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: background,
      appBarTheme: const AppBarTheme(
        backgroundColor: background,
        foregroundColor: text,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: TextStyle(
          color: text,
          fontSize: 20,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.3,
        ),
      ),
      cardTheme: CardTheme(
        color: card,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(color: text.withOpacity(0.06)),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: background,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide.none,
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: primary, width: 1.5),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: error, width: 1.2),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primary,
          foregroundColor: Colors.white,
          minimumSize: const Size(double.infinity, 48),
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 15),
        ),
      ),
      navigationBarTheme: NavigationBarThemeData(
        backgroundColor: card,
        indicatorColor: primary.withOpacity(0.12),
        labelTextStyle: WidgetStateProperty.resolveWith((states) {
          final isSelected = states.contains(WidgetState.selected);
          return TextStyle(
            fontSize: 12,
            fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
            color: isSelected ? primary : text.withOpacity(0.65),
          );
        }),
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/main.dart',
    group: 'Theme & Entry',
    content: `import 'package:flutter/material.dart';
import 'database/database_helper.dart';
import 'screens/books_screen.dart';
import 'screens/borrowing_history_screen.dart';
import 'screens/dashboard_screen.dart';
import 'screens/issue_book_screen.dart';
import 'screens/members_screen.dart';
import 'screens/return_book_screen.dart';
import 'screens/search_screen.dart';
import 'theme/app_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await DatabaseHelper.instance.database;
  runApp(const LibraryManagementApp());
}

class LibraryManagementApp extends StatelessWidget {
  const LibraryManagementApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Library Management System',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: const MainNavigationShell(),
    );
  }
}

class MainNavigationShell extends StatefulWidget {
  const MainNavigationShell({super.key});

  @override
  State<MainNavigationShell> createState() => _MainNavigationShellState();
}

class _MainNavigationShellState extends State<MainNavigationShell> {
  int _selectedIndex = 0;
  int _refreshSeed = 0;

  void _triggerRefresh() {
    setState(() => _refreshSeed++);
  }

  void _navigateToTab(int index) {
    setState(() {
      _selectedIndex = index;
      _refreshSeed++;
    });
  }

  @override
  Widget build(BuildContext context) {
    final screens = [
      DashboardScreen(
        key: ValueKey('dash_$_refreshSeed'),
        onNavigateTab: _navigateToTab,
        onDataChanged: _triggerRefresh,
      ),
      BooksScreen(
        key: ValueKey('books_$_refreshSeed'),
        onDataChanged: _triggerRefresh,
      ),
      MembersScreen(
        key: ValueKey('members_$_refreshSeed'),
        onDataChanged: _triggerRefresh,
      ),
      BorrowingHistoryScreen(
        key: ValueKey('history_$_refreshSeed'),
        onDataChanged: _triggerRefresh,
      ),
      _MoreMenuScreen(
        onOpenScreen: (screen) async {
          await Navigator.of(context).push(
            MaterialPageRoute(builder: (_) => screen),
          );
          _triggerRefresh();
        },
      ),
    ];

    return Scaffold(
      body: IndexedStack(
        index: _selectedIndex,
        children: screens,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        onDestinationSelected: _navigateToTab,
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.dashboard_outlined),
            selectedIcon: Icon(Icons.dashboard),
            label: 'Dashboard',
          ),
          NavigationDestination(
            icon: Icon(Icons.menu_book_outlined),
            selectedIcon: Icon(Icons.menu_book),
            label: 'Books',
          ),
          NavigationDestination(
            icon: Icon(Icons.people_outline),
            selectedIcon: Icon(Icons.people),
            label: 'Members',
          ),
          NavigationDestination(
            icon: Icon(Icons.swap_horiz_outlined),
            selectedIcon: Icon(Icons.swap_horiz),
            label: 'Borrowings',
          ),
          NavigationDestination(
            icon: Icon(Icons.more_horiz_outlined),
            selectedIcon: Icon(Icons.more_horiz),
            label: 'More',
          ),
        ],
      ),
    );
  }
}

class _MoreMenuScreen extends StatelessWidget {
  final Future<void> Function(Widget screen) onOpenScreen;

  const _MoreMenuScreen({required this.onOpenScreen});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('More Actions')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Column(
              children: [
                ListTile(
                  leading: const Icon(Icons.search, color: AppTheme.primary),
                  title: const Text('Search Catalog'),
                  subtitle: const Text('Find books by title, author, or ISBN'),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => onOpenScreen(const SearchScreen()),
                ),
                const Divider(height: 1),
                ListTile(
                  leading: const Icon(Icons.outbox_outlined, color: AppTheme.secondary),
                  title: const Text('Issue Book'),
                  subtitle: const Text('Loan an available copy to a member'),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => onOpenScreen(const IssueBookScreen()),
                ),
                const Divider(height: 1),
                ListTile(
                  leading: const Icon(Icons.assignment_return_outlined, color: AppTheme.primary),
                  title: const Text('Return Book'),
                  subtitle: const Text('Check in active borrowed volumes'),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => onOpenScreen(const ReturnBookScreen()),
                ),
                const Divider(height: 1),
                ListTile(
                  leading: const Icon(Icons.history, color: AppTheme.secondary),
                  title: const Text('Borrowing History'),
                  subtitle: const Text('Review all completed and active loans'),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => onOpenScreen(const BorrowingHistoryScreen()),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/models/book.dart',
    group: 'Models',
    content: `class Book {
  final int? id;
  final String title;
  final String author;
  final String isbn;
  final String? category;
  final String? publisher;
  final int? publicationYear;
  final int totalCopies;
  final int availableCopies;

  const Book({
    this.id,
    required this.title,
    required this.author,
    required this.isbn,
    this.category,
    this.publisher,
    this.publicationYear,
    required this.totalCopies,
    required this.availableCopies,
  });

  bool get isAvailable => availableCopies > 0;

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'title': title.trim(),
      'author': author.trim(),
      'isbn': isbn.trim(),
      'category': category?.trim(),
      'publisher': publisher?.trim(),
      'publication_year': publicationYear,
      'total_copies': totalCopies,
      'available_copies': availableCopies,
    };
  }

  factory Book.fromMap(Map<String, dynamic> map) {
    return Book(
      id: map['id'] as int?,
      title: map['title'] as String,
      author: map['author'] as String,
      isbn: map['isbn'] as String,
      category: map['category'] as String?,
      publisher: map['publisher'] as String?,
      publicationYear: map['publication_year'] as int?,
      totalCopies: map['total_copies'] as int,
      availableCopies: map['available_copies'] as int,
    );
  }

  Book updateBook({
    int? id,
    String? title,
    String? author,
    String? isbn,
    String? category,
    String? publisher,
    int? publicationYear,
    int? totalCopies,
    int? availableCopies,
  }) {
    return Book(
      id: id ?? this.id,
      title: title ?? this.title,
      author: author ?? this.author,
      isbn: isbn ?? this.isbn,
      category: category ?? this.category,
      publisher: publisher ?? this.publisher,
      publicationYear: publicationYear ?? this.publicationYear,
      totalCopies: totalCopies ?? this.totalCopies,
      availableCopies: availableCopies ?? this.availableCopies,
    );
  }
}
`,
  },
  {
    path: 'lib/models/member.dart',
    group: 'Models',
    content: `class Member {
  final int? id;
  final String name;
  final String email;
  final String phone;
  final String? department;
  final String registrationDate;

  const Member({
    this.id,
    required this.name,
    required this.email,
    required this.phone,
    this.department,
    required this.registrationDate,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'name': name.trim(),
      'email': email.trim(),
      'phone': phone.trim(),
      'department': department?.trim(),
      'registration_date': registrationDate,
    };
  }

  factory Member.fromMap(Map<String, dynamic> map) {
    return Member(
      id: map['id'] as int?,
      name: map['name'] as String,
      email: map['email'] as String,
      phone: map['phone'] as String,
      department: map['department'] as String?,
      registrationDate: map['registration_date'] as String,
    );
  }

  Member copyWith({
    int? id,
    String? name,
    String? email,
    String? phone,
    String? department,
    String? registrationDate,
  }) {
    return Member(
      id: id ?? this.id,
      name: name ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      department: department ?? this.department,
      registrationDate: registrationDate ?? this.registrationDate,
    );
  }
}
`,
  },
  {
    path: 'lib/models/borrowing.dart',
    group: 'Models',
    content: `class Borrowing {
  final int? id;
  final int bookId;
  final int memberId;
  final String issueDate;
  final String dueDate;
  final String? returnDate;
  final String status;

  // Optional joined display fields from SQL JOIN queries
  final String? bookTitle;
  final String? memberName;

  const Borrowing({
    this.id,
    required this.bookId,
    required this.memberId,
    required this.issueDate,
    required this.dueDate,
    this.returnDate,
    this.status = 'Borrowed',
    this.bookTitle,
    this.memberName,
  });

  bool get isOverdue {
    if (status == 'Returned') return false;
    final due = DateTime.tryParse(dueDate);
    if (due == null) return false;
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    return due.isBefore(today);
  }

  String get displayStatus =>
      status == 'Returned' ? 'Returned' : (isOverdue ? 'Overdue' : 'Borrowed');

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'book_id': bookId,
      'member_id': memberId,
      'issue_date': issueDate,
      'due_date': dueDate,
      'return_date': returnDate,
      'status': status,
    };
  }

  factory Borrowing.fromMap(Map<String, dynamic> map) {
    return Borrowing(
      id: map['id'] as int?,
      bookId: map['book_id'] as int,
      memberId: map['member_id'] as int,
      issueDate: map['issue_date'] as String,
      dueDate: map['due_date'] as String,
      returnDate: map['return_date'] as String?,
      status: (map['status'] as String?) ?? 'Borrowed',
      bookTitle: map['book_title'] as String?,
      memberName: map['member_name'] as String?,
    );
  }
}
`,
  },
  {
    path: 'lib/database/database_helper.dart',
    group: 'Database',
    content: `import 'package:path/path.dart';
import 'package:sqflite/sqflite.dart';
import '../models/book.dart';
import '../models/borrowing.dart';
import '../models/member.dart';

class DatabaseHelper {
  static final DatabaseHelper instance = DatabaseHelper._internal();
  static Database? _database;

  DatabaseHelper._internal();

  /// Allows unit tests to inject an in-memory sqflite_common_ffi database.
  static void overrideDatabaseForTesting(Database? testDb) {
    _database = testDb;
  }

  Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDatabase();
    return _database!;
  }

  Future<Database> _initDatabase() async {
    final dbPath = await getDatabasesPath();
    final path = join(dbPath, 'library_management.db');

    return openDatabase(
      path,
      version: 1,
      onConfigure: (db) async {
        await db.execute('PRAGMA foreign_keys = ON');
      },
      onCreate: createSchema,
    );
  }

  static Future<void> createSchema(Database db, int version) async {
    await db.execute('''
      CREATE TABLE books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        isbn TEXT UNIQUE NOT NULL,
        category TEXT,
        publisher TEXT,
        publication_year INTEGER,
        total_copies INTEGER NOT NULL CHECK(total_copies >= 1),
        available_copies INTEGER NOT NULL CHECK(available_copies >= 0 AND available_copies <= total_copies)
      )
    ''');

    await db.execute('''
      CREATE TABLE members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        department TEXT,
        registration_date TEXT NOT NULL
      )
    ''');

    await db.execute('''
      CREATE TABLE borrowings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        book_id INTEGER NOT NULL,
        member_id INTEGER NOT NULL,
        issue_date TEXT NOT NULL,
        due_date TEXT NOT NULL,
        return_date TEXT,
        status TEXT NOT NULL DEFAULT 'Borrowed',
        FOREIGN KEY (book_id) REFERENCES books(id),
        FOREIGN KEY (member_id) REFERENCES members(id)
      )
    ''');
  }

  // ===================== BOOKS =====================

  Future<int> insertBook(Book book) async {
    final db = await database;
    if (book.totalCopies < 1) {
      throw ArgumentError('Total copies must be at least 1.');
    }
    if (book.availableCopies < 0 || book.availableCopies > book.totalCopies) {
      throw ArgumentError('Available copies must be between 0 and total copies.');
    }
    return db.insert(
      'books',
      book.toMap()..remove('id'),
      conflictAlgorithm: ConflictAlgorithm.abort,
    );
  }

  Future<List<Book>> getAllBooks() async {
    final db = await database;
    final rows = await db.query('books', orderBy: 'title ASC');
    return rows.map(Book.fromMap).toList();
  }

  Future<Book?> getBookById(int id) async {
    final db = await database;
    final rows = await db.query('books', where: 'id = ?', whereArgs: [id]);
    if (rows.isEmpty) return null;
    return Book.fromMap(rows.first);
  }

  Future<int> updateBook(Book book) async {
    if (book.id == null) {
      throw ArgumentError('Book ID is required for update.');
    }
    if (book.availableCopies < 0 || book.availableCopies > book.totalCopies) {
      throw ArgumentError('Available copies must be between 0 and total copies.');
    }
    final db = await database;
    return db.update(
      'books',
      book.toMap(),
      where: 'id = ?',
      whereArgs: [book.id],
      conflictAlgorithm: ConflictAlgorithm.abort,
    );
  }

  Future<int> deleteBook(int id) async {
    final db = await database;
    final activeLoans = await db.query(
      'borrowings',
      where: "book_id = ? AND status = 'Borrowed'",
      whereArgs: [id],
    );
    if (activeLoans.isNotEmpty) {
      throw StateError('Cannot delete a book with active borrowed copies.');
    }
    await db.delete('borrowings', where: 'book_id = ?', whereArgs: [id]);
    return db.delete('books', where: 'id = ?', whereArgs: [id]);
  }

  Future<List<Book>> searchBooks(String query, {String? category, bool? availableOnly}) async {
    final db = await database;
    final whereClauses = <String>[];
    final whereArgs = <dynamic>[];

    if (query.trim().isNotEmpty) {
      final like = '%\${query.trim()}%';
      whereClauses.add('(title LIKE ? OR author LIKE ? OR isbn LIKE ?)');
      whereArgs.addAll([like, like, like]);
    }
    if (category != null && category != 'All' && category.isNotEmpty) {
      whereClauses.add('category = ?');
      whereArgs.add(category);
    }
    if (availableOnly == true) {
      whereClauses.add('available_copies > 0');
    } else if (availableOnly == false) {
      whereClauses.add('available_copies = 0');
    }

    final rows = await db.query(
      'books',
      where: whereClauses.isEmpty ? null : whereClauses.join(' AND '),
      whereArgs: whereArgs.isEmpty ? null : whereArgs,
      orderBy: 'title ASC',
    );
    return rows.map(Book.fromMap).toList();
  }

  // ===================== MEMBERS =====================

  Future<int> insertMember(Member member) async {
    final db = await database;
    return db.insert('members', member.toMap()..remove('id'));
  }

  Future<List<Member>> getAllMembers() async {
    final db = await database;
    final rows = await db.query('members', orderBy: 'name ASC');
    return rows.map(Member.fromMap).toList();
  }

  Future<Member?> getMemberById(int id) async {
    final db = await database;
    final rows = await db.query('members', where: 'id = ?', whereArgs: [id]);
    if (rows.isEmpty) return null;
    return Member.fromMap(rows.first);
  }

  Future<int> updateMember(Member member) async {
    if (member.id == null) {
      throw ArgumentError('Member ID is required for update.');
    }
    final db = await database;
    return db.update('members', member.toMap(), where: 'id = ?', whereArgs: [member.id]);
  }

  Future<int> deleteMember(int id) async {
    final db = await database;
    final activeLoans = await db.query(
      'borrowings',
      where: "member_id = ? AND status = 'Borrowed'",
      whereArgs: [id],
    );
    if (activeLoans.isNotEmpty) {
      throw StateError(
        'Cannot delete member with \${activeLoans.length} active borrowed book(s).',
      );
    }
    await db.delete('borrowings', where: 'member_id = ?', whereArgs: [id]);
    return db.delete('members', where: 'id = ?', whereArgs: [id]);
  }

  // ===================== BORROWINGS =====================

  Future<int> issueBook({
    required int bookId,
    required int memberId,
    required String issueDate,
    required String dueDate,
  }) async {
    final db = await database;
    return db.transaction<int>((txn) async {
      final memberRows = await txn.query('members', where: 'id = ?', whereArgs: [memberId]);
      if (memberRows.isEmpty) {
        throw StateError('Selected member does not exist.');
      }

      final bookRows = await txn.query('books', where: 'id = ?', whereArgs: [bookId]);
      if (bookRows.isEmpty) {
        throw StateError('Selected book does not exist.');
      }

      final book = Book.fromMap(bookRows.first);
      if (book.availableCopies <= 0) {
        throw StateError('No available copies left for "\${book.title}".');
      }

      await txn.update(
        'books',
        {'available_copies': book.availableCopies - 1},
        where: 'id = ? AND available_copies > 0',
        whereArgs: [bookId],
      );

      return txn.insert('borrowings', {
        'book_id': bookId,
        'member_id': memberId,
        'issue_date': issueDate,
        'due_date': dueDate,
        'return_date': null,
        'status': 'Borrowed',
      });
    });
  }

  Future<void> returnBook({
    required int borrowingId,
    required String returnDate,
  }) async {
    final db = await database;
    await db.transaction<void>((txn) async {
      final rows = await txn.query('borrowings', where: 'id = ?', whereArgs: [borrowingId]);
      if (rows.isEmpty) {
        throw StateError('Borrowing record #\$borrowingId not found.');
      }

      final borrowing = Borrowing.fromMap(rows.first);
      if (borrowing.status == 'Returned') {
        throw StateError('This book has already been returned.');
      }

      final bookRows = await txn.query('books', where: 'id = ?', whereArgs: [borrowing.bookId]);
      if (bookRows.isEmpty) {
        throw StateError('Associated book record not found.');
      }

      final book = Book.fromMap(bookRows.first);
      final updatedCopies = book.availableCopies + 1;
      if (updatedCopies > book.totalCopies) {
        throw StateError('Available copies cannot exceed total copies.');
      }

      await txn.update(
        'borrowings',
        {'status': 'Returned', 'return_date': returnDate},
        where: 'id = ?',
        whereArgs: [borrowingId],
      );

      await txn.update(
        'books',
        {'available_copies': updatedCopies},
        where: 'id = ?',
        whereArgs: [book.id],
      );
    });
  }

  Future<List<Borrowing>> getAllBorrowings() async {
    final db = await database;
    final rows = await db.rawQuery('''
      SELECT b.*, bk.title AS book_title, m.name AS member_name
      FROM borrowings b
      INNER JOIN books bk ON b.book_id = bk.id
      INNER JOIN members m ON b.member_id = m.id
      ORDER BY COALESCE(b.return_date, b.issue_date) DESC, b.id DESC
    ''');
    return rows.map(Borrowing.fromMap).toList();
  }

  Future<List<Borrowing>> getActiveBorrowings() async {
    final db = await database;
    final rows = await db.rawQuery('''
      SELECT b.*, bk.title AS book_title, m.name AS member_name
      FROM borrowings b
      INNER JOIN books bk ON b.book_id = bk.id
      INNER JOIN members m ON b.member_id = m.id
      WHERE b.status = 'Borrowed'
      ORDER BY b.due_date ASC, b.id DESC
    ''');
    return rows.map(Borrowing.fromMap).toList();
  }

  Future<List<Borrowing>> getMemberBorrowings(int memberId) async {
    final db = await database;
    final rows = await db.rawQuery('''
      SELECT b.*, bk.title AS book_title, m.name AS member_name
      FROM borrowings b
      INNER JOIN books bk ON b.book_id = bk.id
      INNER JOIN members m ON b.member_id = m.id
      WHERE b.member_id = ?
      ORDER BY COALESCE(b.return_date, b.issue_date) DESC, b.id DESC
    ''', [memberId]);
    return rows.map(Borrowing.fromMap).toList();
  }
}
`,
  },
  {
    path: 'lib/services/book_service.dart',
    group: 'Services',
    content: `import 'package:sqflite/sqflite.dart';
import '../database/database_helper.dart';
import '../models/book.dart';

class BookService {
  final DatabaseHelper _dbHelper;

  BookService({DatabaseHelper? dbHelper}) : _dbHelper = dbHelper ?? DatabaseHelper.instance;

  void validateBook(Book book) {
    final currentYear = DateTime.now().year;
    if (book.title.trim().isEmpty) {
      throw ArgumentError('Book title is required.');
    }
    if (book.author.trim().isEmpty) {
      throw ArgumentError('Author name is required.');
    }
    if (book.isbn.trim().isEmpty) {
      throw ArgumentError('ISBN is required.');
    }
    if (book.publicationYear != null &&
        (book.publicationYear! < 1450 || book.publicationYear! > currentYear + 1)) {
      throw ArgumentError('Publication year must be between 1450 and \${currentYear + 1}.');
    }
    if (book.totalCopies < 1) {
      throw ArgumentError('Total copies must be at least 1.');
    }
    if (book.availableCopies < 0 || book.availableCopies > book.totalCopies) {
      throw ArgumentError('Available copies must be between 0 and total copies.');
    }
  }

  Future<int> addBook(Book book) async {
    validateBook(book);
    try {
      return await _dbHelper.insertBook(book);
    } on DatabaseException catch (e) {
      if (e.isUniqueConstraintError()) {
        throw StateError('A book with ISBN "\${book.isbn}" already exists.');
      }
      rethrow;
    }
  }

  Future<List<Book>> getAllBooks() => _dbHelper.getAllBooks();

  Future<Book?> getBookById(int id) => _dbHelper.getBookById(id);

  Future<int> updateBook(Book book) async {
    validateBook(book);
    try {
      return await _dbHelper.updateBook(book);
    } on DatabaseException catch (e) {
      if (e.isUniqueConstraintError()) {
        throw StateError('Another book already uses ISBN "\${book.isbn}".');
      }
      rethrow;
    }
  }

  Future<int> deleteBook(int id) => _dbHelper.deleteBook(id);

  Future<List<Book>> searchBooks(String query, {String? category, bool? availableOnly}) {
    return _dbHelper.searchBooks(query, category: category, availableOnly: availableOnly);
  }
}
`,
  },
  {
    path: 'lib/services/member_service.dart',
    group: 'Services',
    content: `import '../database/database_helper.dart';
import '../models/member.dart';

class MemberService {
  final DatabaseHelper _dbHelper;

  MemberService({DatabaseHelper? dbHelper}) : _dbHelper = dbHelper ?? DatabaseHelper.instance;

  void validateMember(Member member) {
    if (member.name.trim().isEmpty) {
      throw ArgumentError('Full name is required.');
    }
    if (member.email.trim().isEmpty || !member.email.contains('@')) {
      throw ArgumentError('Enter a valid email address.');
    }
    if (member.phone.trim().length < 7) {
      throw ArgumentError('Enter a valid phone number.');
    }
  }

  Future<int> addMember(Member member) {
    validateMember(member);
    return _dbHelper.insertMember(member);
  }

  Future<List<Member>> getAllMembers() => _dbHelper.getAllMembers();

  Future<Member?> getMemberById(int id) => _dbHelper.getMemberById(id);

  Future<int> updateMember(Member member) {
    validateMember(member);
    return _dbHelper.updateMember(member);
  }

  Future<int> deleteMember(int id) => _dbHelper.deleteMember(id);
}
`,
  },
  {
    path: 'lib/services/borrowing_service.dart',
    group: 'Services',
    content: `import 'package:intl/intl.dart';
import '../database/database_helper.dart';
import '../models/borrowing.dart';

class BorrowingService {
  final DatabaseHelper _dbHelper;

  BorrowingService({DatabaseHelper? dbHelper}) : _dbHelper = dbHelper ?? DatabaseHelper.instance;

  String formatDate(DateTime date) => DateFormat('yyyy-MM-dd').format(date);

  Future<int> issueBook({
    required int bookId,
    required int memberId,
    required DateTime issueDate,
    required DateTime dueDate,
  }) {
    if (dueDate.isBefore(issueDate)) {
      throw ArgumentError('Due date must be on or after the issue date.');
    }
    return _dbHelper.issueBook(
      bookId: bookId,
      memberId: memberId,
      issueDate: formatDate(issueDate),
      dueDate: formatDate(dueDate),
    );
  }

  Future<void> returnBook(int borrowingId, {DateTime? returnDate}) {
    return _dbHelper.returnBook(
      borrowingId: borrowingId,
      returnDate: formatDate(returnDate ?? DateTime.now()),
    );
  }

  Future<List<Borrowing>> getAllBorrowings() => _dbHelper.getAllBorrowings();

  Future<List<Borrowing>> getActiveBorrowings() => _dbHelper.getActiveBorrowings();

  Future<List<Borrowing>> getMemberBorrowings(int memberId) {
    return _dbHelper.getMemberBorrowings(memberId);
  }
}
`,
  },
  {
    path: 'test/book_service_test.dart',
    group: 'Tests',
    content: `import 'package:flutter_test/flutter_test.dart';
import 'package:library_management_system/database/database_helper.dart';
import 'package:library_management_system/models/book.dart';
import 'package:library_management_system/services/book_service.dart';
import 'package:sqflite_common_ffi/sqflite_ffi.dart';

void main() {
  late Database db;
  late BookService bookService;

  setUpAll(() {
    sqfliteFfiInit();
    databaseFactory = databaseFactoryFfi;
  });

  setUp(() async {
    db = await openDatabase(
      inMemoryDatabasePath,
      version: 1,
      onConfigure: (database) => database.execute('PRAGMA foreign_keys = ON'),
      onCreate: DatabaseHelper.createSchema,
    );
    DatabaseHelper.overrideDatabaseForTesting(db);
    bookService = BookService();
  });

  tearDown(() async {
    await db.close();
    DatabaseHelper.overrideDatabaseForTesting(null);
  });

  test('adds a valid book and retrieves it', () async {
    final id = await bookService.addBook(
      const Book(
        title: 'Clean Architecture',
        author: 'Robert C. Martin',
        isbn: '978-0-13-449416-6',
        category: 'Software Engineering',
        publisher: 'Pearson',
        publicationYear: 2017,
        totalCopies: 3,
        availableCopies: 3,
      ),
    );
    final saved = await bookService.getBookById(id);
    expect(saved, isNotNull);
    expect(saved!.title, 'Clean Architecture');
  });

  test('prevents duplicate ISBN entries', () async {
    const sample = Book(
      title: 'Book One',
      author: 'Author A',
      isbn: '978-1-234-56789-0',
      totalCopies: 2,
      availableCopies: 2,
    );
    await bookService.addBook(sample);
    expect(() => bookService.addBook(sample), throwsStateError);
  });

  test('searches books by title and author', () async {
    await bookService.addBook(
      const Book(
        title: 'Introduction to Algorithms',
        author: 'Thomas Cormen',
        isbn: '978-0-262-04630-5',
        totalCopies: 4,
        availableCopies: 4,
      ),
    );
    expect((await bookService.searchBooks('Algorithms')).length, 1);
    expect((await bookService.searchBooks('Cormen')).length, 1);
  });

  test('rejects invalid copy counts', () async {
    expect(
      () => bookService.addBook(
        const Book(
          title: 'Invalid Book',
          author: 'Author X',
          isbn: '978-0-000-00000-1',
          totalCopies: 2,
          availableCopies: 5,
        ),
      ),
      throwsArgumentError,
    );
  });
}
`,
  },
  {
    path: 'test/borrowing_service_test.dart',
    group: 'Tests',
    content: `import 'package:flutter_test/flutter_test.dart';
import 'package:library_management_system/database/database_helper.dart';
import 'package:library_management_system/models/book.dart';
import 'package:library_management_system/models/member.dart';
import 'package:library_management_system/services/book_service.dart';
import 'package:library_management_system/services/borrowing_service.dart';
import 'package:library_management_system/services/member_service.dart';
import 'package:sqflite_common_ffi/sqflite_ffi.dart';

void main() {
  late Database db;
  late BookService bookService;
  late MemberService memberService;
  late BorrowingService borrowingService;

  setUpAll(() {
    sqfliteFfiInit();
    databaseFactory = databaseFactoryFfi;
  });

  setUp(() async {
    db = await openDatabase(
      inMemoryDatabasePath,
      version: 1,
      onConfigure: (database) => database.execute('PRAGMA foreign_keys = ON'),
      onCreate: DatabaseHelper.createSchema,
    );
    DatabaseHelper.overrideDatabaseForTesting(db);
    bookService = BookService();
    memberService = MemberService();
    borrowingService = BorrowingService();
  });

  tearDown(() async {
    await db.close();
    DatabaseHelper.overrideDatabaseForTesting(null);
  });

  test('issues and returns a book while keeping copy counts accurate', () async {
    final bookId = await bookService.addBook(
      const Book(
        title: 'Database System Concepts',
        author: 'Silberschatz',
        isbn: '978-0-07-802215-9',
        totalCopies: 1,
        availableCopies: 1,
      ),
    );
    final memberId = await memberService.addMember(
      const Member(
        name: 'Ananya Rao',
        email: 'ananya@university.edu',
        phone: '9845021432',
        department: 'Computer Science',
        registrationDate: '2026-01-10',
      ),
    );

    final borrowingId = await borrowingService.issueBook(
      bookId: bookId,
      memberId: memberId,
      issueDate: DateTime(2026, 2, 1),
      dueDate: DateTime(2026, 2, 15),
    );

    expect((await bookService.getBookById(bookId))!.availableCopies, 0);

    // Prevent issuing when 0 copies remain
    expect(
      () => borrowingService.issueBook(
        bookId: bookId,
        memberId: memberId,
        issueDate: DateTime(2026, 2, 2),
        dueDate: DateTime(2026, 2, 16),
      ),
      throwsStateError,
    );

    // Prevent deleting member with active loan
    expect(() => memberService.deleteMember(memberId), throwsStateError);

    // Return book and verify copies restored
    await borrowingService.returnBook(borrowingId, returnDate: DateTime(2026, 2, 10));
    expect((await bookService.getBookById(bookId))!.availableCopies, 1);

    // Prevent duplicate return
    expect(() => borrowingService.returnBook(borrowingId), throwsStateError);
  });
}
`,
  },
];
