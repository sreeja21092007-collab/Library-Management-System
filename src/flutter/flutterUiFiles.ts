import { FlutterSourceFile } from './flutterCoreFiles';

export const FLUTTER_UI_FILES: FlutterSourceFile[] = [
  {
    path: 'lib/widgets/dashboard_card.dart',
    group: 'Widgets',
    content: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class DashboardCard extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;
  final Color accentColor;

  const DashboardCard({
    super.key,
    required this.label,
    required this.value,
    required this.icon,
    this.accentColor = AppTheme.primary,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w500,
                    color: AppTheme.text.withOpacity(0.65),
                  ),
                ),
                Icon(icon, size: 18, color: accentColor),
              ],
            ),
            const SizedBox(height: 10),
            Text(
              value,
              style: const TextStyle(
                fontSize: 28,
                fontWeight: FontWeight.w700,
                color: AppTheme.text,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/widgets/custom_text_field.dart',
    group: 'Widgets',
    content: `import 'package:flutter/material.dart';

class CustomTextField extends StatelessWidget {
  final TextEditingController controller;
  final String label;
  final String? hint;
  final TextInputType keyboardType;
  final String? Function(String?)? validator;
  final int maxLines;

  const CustomTextField({
    super.key,
    required this.controller,
    required this.label,
    this.hint,
    this.keyboardType = TextInputType.text,
    this.validator,
    this.maxLines = 1,
  });

  @override
  Widget build(BuildContext context) {
    return TextFormField(
      controller: controller,
      keyboardType: keyboardType,
      validator: validator,
      maxLines: maxLines,
      decoration: InputDecoration(
        labelText: label,
        hintText: hint,
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/widgets/book_card.dart',
    group: 'Widgets',
    content: `import 'package:flutter/material.dart';
import '../models/book.dart';
import '../theme/app_theme.dart';

class BookCard extends StatelessWidget {
  final Book book;
  final VoidCallback onTap;
  final VoidCallback? onEdit;
  final VoidCallback? onDelete;

  const BookCard({
    super.key,
    required this.book,
    required this.onTap,
    this.onEdit,
    this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    final available = book.isAvailable;
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 62,
                height: 86,
                decoration: BoxDecoration(
                  color: AppTheme.primary,
                  borderRadius: BorderRadius.circular(10),
                ),
                alignment: Alignment.center,
                padding: const EdgeInsets.all(6),
                child: Text(
                  book.title,
                  maxLines: 3,
                  overflow: TextOverflow.ellipsis,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 10,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      book.title,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.w700,
                        color: AppTheme.text,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      book.author,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(fontSize: 13, color: AppTheme.text.withOpacity(0.7)),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      'ISBN \${book.isbn} · \${book.category ?? "General"}',
                      style: TextStyle(fontSize: 11, color: AppTheme.text.withOpacity(0.55)),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          available
                              ? 'Available (\${book.availableCopies}/\${book.totalCopies})'
                              : 'Borrowed Out (0/\${book.totalCopies})',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                            color: available ? AppTheme.success : AppTheme.error,
                          ),
                        ),
                        Row(
                          children: [
                            if (onEdit != null)
                              IconButton(
                                icon: const Icon(Icons.edit_outlined, size: 18),
                                onPressed: onEdit,
                                visualDensity: VisualDensity.compact,
                              ),
                            if (onDelete != null)
                              IconButton(
                                icon: const Icon(Icons.delete_outline, size: 18, color: AppTheme.error),
                                onPressed: onDelete,
                                visualDensity: VisualDensity.compact,
                              ),
                          ],
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/widgets/member_card.dart',
    group: 'Widgets',
    content: `import 'package:flutter/material.dart';
import '../models/member.dart';
import '../theme/app_theme.dart';

class MemberCard extends StatelessWidget {
  final Member member;
  final VoidCallback onHistory;
  final VoidCallback onEdit;
  final VoidCallback onDelete;

  const MemberCard({
    super.key,
    required this.member,
    required this.onHistory,
    required this.onEdit,
    required this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    final initials = member.name
        .trim()
        .split(' ')
        .where((e) => e.isNotEmpty)
        .take(2)
        .map((e) => e[0].toUpperCase())
        .join();

    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          children: [
            Row(
              children: [
                CircleAvatar(
                  backgroundColor: AppTheme.primary.withOpacity(0.12),
                  foregroundColor: AppTheme.primary,
                  child: Text(initials, style: const TextStyle(fontWeight: FontWeight.w700)),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(member.name, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
                      Text(
                        '\${member.department ?? "General"} · ID #\${member.id}',
                        style: TextStyle(fontSize: 12, color: AppTheme.text.withOpacity(0.6)),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Align(
              alignment: Alignment.centerLeft,
              child: Text(
                '\${member.email} · \${member.phone}',
                style: TextStyle(fontSize: 12, color: AppTheme.text.withOpacity(0.7)),
              ),
            ),
            const Divider(height: 20),
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                TextButton.icon(
                  onPressed: onHistory,
                  icon: const Icon(Icons.history, size: 16),
                  label: const Text('History'),
                ),
                IconButton(
                  onPressed: onEdit,
                  icon: const Icon(Icons.edit_outlined, size: 18),
                ),
                IconButton(
                  onPressed: onDelete,
                  icon: const Icon(Icons.delete_outline, size: 18, color: AppTheme.error),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/dashboard_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/book.dart';
import '../models/borrowing.dart';
import '../services/book_service.dart';
import '../services/borrowing_service.dart';
import '../services/member_service.dart';
import '../theme/app_theme.dart';
import '../widgets/dashboard_card.dart';
import 'add_book_screen.dart';
import 'issue_book_screen.dart';
import 'return_book_screen.dart';

class DashboardScreen extends StatefulWidget {
  final ValueChanged<int> onNavigateTab;
  final VoidCallback onDataChanged;

  const DashboardScreen({
    super.key,
    required this.onNavigateTab,
    required this.onDataChanged,
  });

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  final _bookService = BookService();
  final _memberService = MemberService();
  final _borrowingService = BorrowingService();

  bool _loading = true;
  int _totalBooks = 0;
  int _availableCopies = 0;
  int _borrowedCount = 0;
  int _totalMembers = 0;
  List<Borrowing> _recent = [];

  @override
  void initState() {
    super.initState();
    _loadDashboard();
  }

  Future<void> _loadDashboard() async {
    final List<Book> books = await _bookService.getAllBooks();
    final members = await _memberService.getAllMembers();
    final borrowings = await _borrowingService.getAllBorrowings();
    final active = borrowings.where((b) => b.status == 'Borrowed').length;
    final available = books.fold<int>(0, (sum, b) => sum + b.availableCopies);

    if (!mounted) return;
    setState(() {
      _totalBooks = books.length;
      _availableCopies = available;
      _borrowedCount = active;
      _totalMembers = members.length;
      _recent = borrowings.take(5).toList();
      _loading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Library Management System')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: _loadDashboard,
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: AppTheme.primary,
                      borderRadius: BorderRadius.circular(18),
                    ),
                    child: const Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Welcome back',
                          style: TextStyle(color: AppTheme.accent, fontSize: 13, fontWeight: FontWeight.w600),
                        ),
                        SizedBox(height: 6),
                        Text(
                          'Manage books, members, and loans seamlessly offline.',
                          style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w700),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),
                  GridView.count(
                    crossAxisCount: 2,
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    mainAxisSpacing: 12,
                    crossAxisSpacing: 12,
                    childAspectRatio: 1.45,
                    children: [
                      DashboardCard(label: 'Total Books', value: '\$_totalBooks', icon: Icons.menu_book),
                      DashboardCard(label: 'Available Copies', value: '\$_availableCopies', icon: Icons.check_circle_outline, accentColor: AppTheme.success),
                      DashboardCard(label: 'Borrowed Books', value: '\$_borrowedCount', icon: Icons.swap_horiz, accentColor: AppTheme.secondary),
                      DashboardCard(label: 'Total Members', value: '\$_totalMembers', icon: Icons.people_outline),
                    ],
                  ),
                  const SizedBox(height: 20),
                  const Text('Quick Actions', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 10,
                    runSpacing: 10,
                    children: [
                      ActionChip(
                        avatar: const Icon(Icons.add, size: 16),
                        label: const Text('Add Book'),
                        onPressed: () async {
                          await Navigator.push(context, MaterialPageRoute(builder: (_) => const AddBookScreen()));
                          widget.onDataChanged();
                          _loadDashboard();
                        },
                      ),
                      ActionChip(
                        avatar: const Icon(Icons.menu_book_outlined, size: 16),
                        label: const Text('View Books'),
                        onPressed: () => widget.onNavigateTab(1),
                      ),
                      ActionChip(
                        avatar: const Icon(Icons.outbox_outlined, size: 16),
                        label: const Text('Issue Book'),
                        onPressed: () async {
                          await Navigator.push(context, MaterialPageRoute(builder: (_) => const IssueBookScreen()));
                          widget.onDataChanged();
                          _loadDashboard();
                        },
                      ),
                      ActionChip(
                        avatar: const Icon(Icons.assignment_return_outlined, size: 16),
                        label: const Text('Return Book'),
                        onPressed: () async {
                          await Navigator.push(context, MaterialPageRoute(builder: (_) => const ReturnBookScreen()));
                          widget.onDataChanged();
                          _loadDashboard();
                        },
                      ),
                      ActionChip(
                        avatar: const Icon(Icons.people_outline, size: 16),
                        label: const Text('Manage Members'),
                        onPressed: () => widget.onNavigateTab(2),
                      ),
                    ],
                  ),
                  const SizedBox(height: 22),
                  const Text('Recent Activity', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 10),
                  if (_recent.isEmpty)
                    const Card(
                      child: Padding(
                        padding: EdgeInsets.all(20),
                        child: Text('No borrowing activity yet.'),
                      ),
                    )
                  else
                    Card(
                      child: Column(
                        children: _recent.map((b) {
                          final color = b.displayStatus == 'Returned'
                              ? AppTheme.success
                              : (b.displayStatus == 'Overdue' ? AppTheme.warning : AppTheme.primary);
                          return ListTile(
                            title: Text(b.bookTitle ?? 'Book #\${b.bookId}', style: const TextStyle(fontWeight: FontWeight.w600)),
                            subtitle: Text('\${b.memberName ?? "Member #\${b.memberId}"} · Due \${b.dueDate}'),
                            trailing: Text(b.displayStatus, style: TextStyle(color: color, fontWeight: FontWeight.w700, fontSize: 12)),
                          );
                        }).toList(),
                      ),
                    ),
                ],
              ),
            ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/books_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/book.dart';
import '../services/book_service.dart';
import '../widgets/book_card.dart';
import 'add_book_screen.dart';
import 'book_details_screen.dart';

class BooksScreen extends StatefulWidget {
  final VoidCallback onDataChanged;
  const BooksScreen({super.key, required this.onDataChanged});

  @override
  State<BooksScreen> createState() => _BooksScreenState();
}

class _BooksScreenState extends State<BooksScreen> {
  final _bookService = BookService();
  final _searchCtrl = TextEditingController();
  List<Book> _books = [];
  String _category = 'All';
  bool? _availableOnly;
  bool _sortAsc = true;

  @override
  void initState() {
    super.initState();
    _loadBooks();
  }

  Future<void> _loadBooks() async {
    final result = await _bookService.searchBooks(
      _searchCtrl.text,
      category: _category,
      availableOnly: _availableOnly,
    );
    result.sort((a, b) => _sortAsc ? a.title.compareTo(b.title) : b.title.compareTo(a.title));
    if (mounted) setState(() => _books = result);
  }

  Future<void> _deleteBook(Book book) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Delete Book'),
        content: Text('Delete "\${book.title}" from the catalog?'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Cancel')),
          TextButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Delete')),
        ],
      ),
    );
    if (confirmed != true) return;
    try {
      await _bookService.deleteBook(book.id!);
      widget.onDataChanged();
      _loadBooks();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Books'),
        actions: [
          IconButton(
            icon: Icon(_sortAsc ? Icons.sort_by_alpha : Icons.swap_vert),
            onPressed: () {
              setState(() => _sortAsc = !_sortAsc);
              _loadBooks();
            },
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () async {
          await Navigator.push(context, MaterialPageRoute(builder: (_) => const AddBookScreen()));
          widget.onDataChanged();
          _loadBooks();
        },
        icon: const Icon(Icons.add),
        label: const Text('Add Book'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 10),
            child: TextField(
              controller: _searchCtrl,
              onChanged: (_) => _loadBooks(),
              decoration: const InputDecoration(
                hintText: 'Search by title, author, or ISBN...',
                prefixIcon: Icon(Icons.search),
              ),
            ),
          ),
          Expanded(
            child: _books.isEmpty
                ? const Center(child: Text('No books found. Tap Add Book to begin.'))
                : ListView.builder(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 88),
                    itemCount: _books.length,
                    itemBuilder: (_, i) {
                      final book = _books[i];
                      return BookCard(
                        book: book,
                        onTap: () async {
                          await Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => BookDetailsScreen(bookId: book.id!)),
                          );
                          widget.onDataChanged();
                          _loadBooks();
                        },
                        onEdit: () async {
                          await Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => AddBookScreen(editingBook: book)),
                          );
                          widget.onDataChanged();
                          _loadBooks();
                        },
                        onDelete: () => _deleteBook(book),
                      );
                    },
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
    path: 'lib/screens/add_book_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/book.dart';
import '../services/book_service.dart';
import '../widgets/custom_text_field.dart';

class AddBookScreen extends StatefulWidget {
  final Book? editingBook;
  const AddBookScreen({super.key, this.editingBook});

  @override
  State<AddBookScreen> createState() => _AddBookScreenState();
}

class _AddBookScreenState extends State<AddBookScreen> {
  final _formKey = GlobalKey<FormState>();
  final _bookService = BookService();

  late final TextEditingController _title;
  late final TextEditingController _author;
  late final TextEditingController _isbn;
  late final TextEditingController _category;
  late final TextEditingController _publisher;
  late final TextEditingController _year;
  late final TextEditingController _total;
  late final TextEditingController _available;

  @override
  void initState() {
    super.initState();
    final b = widget.editingBook;
    _title = TextEditingController(text: b?.title ?? '');
    _author = TextEditingController(text: b?.author ?? '');
    _isbn = TextEditingController(text: b?.isbn ?? '');
    _category = TextEditingController(text: b?.category ?? 'Computer Science');
    _publisher = TextEditingController(text: b?.publisher ?? '');
    _year = TextEditingController(text: (b?.publicationYear ?? DateTime.now().year).toString());
    _total = TextEditingController(text: (b?.totalCopies ?? 1).toString());
    _available = TextEditingController(text: (b?.availableCopies ?? 1).toString());
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    final total = int.parse(_total.text.trim());
    final available = int.parse(_available.text.trim());
    final book = Book(
      id: widget.editingBook?.id,
      title: _title.text,
      author: _author.text,
      isbn: _isbn.text,
      category: _category.text,
      publisher: _publisher.text,
      publicationYear: int.tryParse(_year.text.trim()),
      totalCopies: total,
      availableCopies: available,
    );

    try {
      if (widget.editingBook == null) {
        await _bookService.addBook(book);
      } else {
        await _bookService.updateBook(book);
      }
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(widget.editingBook == null ? 'Book added successfully.' : 'Book updated successfully.')),
      );
      Navigator.pop(context, true);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(widget.editingBook == null ? 'Add Book' : 'Edit Book')),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            CustomTextField(
              controller: _title,
              label: 'Book Title *',
              validator: (v) => (v == null || v.trim().isEmpty) ? 'Title is required' : null,
            ),
            const SizedBox(height: 12),
            CustomTextField(
              controller: _author,
              label: 'Author Name *',
              validator: (v) => (v == null || v.trim().isEmpty) ? 'Author is required' : null,
            ),
            const SizedBox(height: 12),
            CustomTextField(
              controller: _isbn,
              label: 'ISBN *',
              validator: (v) => (v == null || v.trim().isEmpty) ? 'ISBN is required' : null,
            ),
            const SizedBox(height: 12),
            CustomTextField(controller: _category, label: 'Category'),
            const SizedBox(height: 12),
            CustomTextField(controller: _publisher, label: 'Publisher'),
            const SizedBox(height: 12),
            CustomTextField(
              controller: _year,
              label: 'Publication Year',
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: CustomTextField(
                    controller: _total,
                    label: 'Total Copies *',
                    keyboardType: TextInputType.number,
                    validator: (v) {
                      final n = int.tryParse(v ?? '');
                      return (n == null || n < 1) ? 'Min 1 copy' : null;
                    },
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: CustomTextField(
                    controller: _available,
                    label: 'Available Copies *',
                    keyboardType: TextInputType.number,
                    validator: (v) {
                      final avail = int.tryParse(v ?? '');
                      final total = int.tryParse(_total.text) ?? 0;
                      if (avail == null || avail < 0) return 'Cannot be < 0';
                      if (avail > total) return 'Max \$total';
                      return null;
                    },
                  ),
                ),
              ],
            ),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: _save,
              child: Text(widget.editingBook == null ? 'Save Book' : 'Update Book'),
            ),
          ],
        ),
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/book_details_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/book.dart';
import '../services/book_service.dart';
import '../theme/app_theme.dart';
import 'add_book_screen.dart';
import 'issue_book_screen.dart';

class BookDetailsScreen extends StatefulWidget {
  final int bookId;
  const BookDetailsScreen({super.key, required this.bookId});

  @override
  State<BookDetailsScreen> createState() => _BookDetailsScreenState();
}

class _BookDetailsScreenState extends State<BookDetailsScreen> {
  final _bookService = BookService();
  Book? _book;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final result = await _bookService.getBookById(widget.bookId);
    if (mounted) setState(() => _book = result);
  }

  @override
  Widget build(BuildContext context) {
    final book = _book;
    return Scaffold(
      appBar: AppBar(title: const Text('Book Details')),
      body: book == null
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                Text(book.title, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w700)),
                const SizedBox(height: 4),
                Text('by \${book.author}', style: const TextStyle(fontSize: 16)),
                const SizedBox(height: 16),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      children: [
                        _row('ISBN', book.isbn),
                        _row('Category', book.category ?? 'General'),
                        _row('Publisher', book.publisher ?? '—'),
                        _row('Publication Year', '\${book.publicationYear ?? "—"}'),
                        _row('Total Copies', '\${book.totalCopies}'),
                        _row('Available Copies', '\${book.availableCopies}'),
                        _row('Status', book.isAvailable ? 'Available' : 'Borrowed Out'),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 20),
                ElevatedButton.icon(
                  onPressed: book.isAvailable
                      ? () async {
                          await Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => IssueBookScreen(initialBookId: book.id)),
                          );
                          _load();
                        }
                      : null,
                  icon: const Icon(Icons.outbox_outlined),
                  label: Text(book.isAvailable ? 'Issue Book' : 'No Copies Available'),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () async {
                          await Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => AddBookScreen(editingBook: book)),
                          );
                          _load();
                        },
                        icon: const Icon(Icons.edit_outlined),
                        label: const Text('Edit'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: OutlinedButton.icon(
                        style: OutlinedButton.styleFrom(foregroundColor: AppTheme.error),
                        onPressed: () async {
                          try {
                            await _bookService.deleteBook(book.id!);
                            if (context.mounted) Navigator.pop(context, true);
                          } catch (e) {
                            if (context.mounted) {
                              ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
                            }
                          }
                        },
                        icon: const Icon(Icons.delete_outline),
                        label: const Text('Delete'),
                      ),
                    ),
                  ],
                ),
              ],
            ),
    );
  }

  Widget _row(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: TextStyle(color: AppTheme.text.withOpacity(0.6))),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/members_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/member.dart';
import '../services/borrowing_service.dart';
import '../services/member_service.dart';
import '../widgets/member_card.dart';
import 'add_member_screen.dart';

class MembersScreen extends StatefulWidget {
  final VoidCallback onDataChanged;
  const MembersScreen({super.key, required this.onDataChanged});

  @override
  State<MembersScreen> createState() => _MembersScreenState();
}

class _MembersScreenState extends State<MembersScreen> {
  final _memberService = MemberService();
  final _borrowingService = BorrowingService();
  final _searchCtrl = TextEditingController();
  List<Member> _members = [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final all = await _memberService.getAllMembers();
    final q = _searchCtrl.text.trim().toLowerCase();
    final filtered = q.isEmpty
        ? all
        : all.where((m) => m.name.toLowerCase().contains(q) || m.email.toLowerCase().contains(q)).toList();
    if (mounted) setState(() => _members = filtered);
  }

  Future<void> _showHistory(Member member) async {
    final history = await _borrowingService.getMemberBorrowings(member.id!);
    if (!mounted) return;
    showModalBottomSheet(
      context: context,
      showDragHandle: true,
      builder: (_) => ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text('\${member.name} — Borrowing History', style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
          const SizedBox(height: 12),
          if (history.isEmpty)
            const Padding(padding: EdgeInsets.all(20), child: Text('No borrowing history yet.'))
          else
            ...history.map(
              (b) => ListTile(
                title: Text(b.bookTitle ?? 'Book #\${b.bookId}'),
                subtitle: Text('Issued \${b.issueDate} · Due \${b.dueDate}'),
                trailing: Text(b.displayStatus),
              ),
            ),
        ],
      ),
    );
  }

  Future<void> _deleteMember(Member member) async {
    try {
      await _memberService.deleteMember(member.id!);
      widget.onDataChanged();
      _load();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Members')),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () async {
          await Navigator.push(context, MaterialPageRoute(builder: (_) => const AddMemberScreen()));
          widget.onDataChanged();
          _load();
        },
        icon: const Icon(Icons.person_add_outlined),
        label: const Text('Add Member'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 10),
            child: TextField(
              controller: _searchCtrl,
              onChanged: (_) => _load(),
              decoration: const InputDecoration(
                hintText: 'Search members...',
                prefixIcon: Icon(Icons.search),
              ),
            ),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 88),
              itemCount: _members.length,
              itemBuilder: (_, i) {
                final m = _members[i];
                return MemberCard(
                  member: m,
                  onHistory: () => _showHistory(m),
                  onEdit: () async {
                    await Navigator.push(context, MaterialPageRoute(builder: (_) => AddMemberScreen(editingMember: m)));
                    widget.onDataChanged();
                    _load();
                  },
                  onDelete: () => _deleteMember(m),
                );
              },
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
    path: 'lib/screens/add_member_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../models/member.dart';
import '../services/member_service.dart';
import '../widgets/custom_text_field.dart';

class AddMemberScreen extends StatefulWidget {
  final Member? editingMember;
  const AddMemberScreen({super.key, this.editingMember});

  @override
  State<AddMemberScreen> createState() => _AddMemberScreenState();
}

class _AddMemberScreenState extends State<AddMemberScreen> {
  final _formKey = GlobalKey<FormState>();
  final _service = MemberService();

  late final TextEditingController _name;
  late final TextEditingController _email;
  late final TextEditingController _phone;
  late final TextEditingController _department;

  @override
  void initState() {
    super.initState();
    final m = widget.editingMember;
    _name = TextEditingController(text: m?.name ?? '');
    _email = TextEditingController(text: m?.email ?? '');
    _phone = TextEditingController(text: m?.phone ?? '');
    _department = TextEditingController(text: m?.department ?? 'Computer Science');
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    final member = Member(
      id: widget.editingMember?.id,
      name: _name.text,
      email: _email.text,
      phone: _phone.text,
      department: _department.text,
      registrationDate: widget.editingMember?.registrationDate ?? DateFormat('yyyy-MM-dd').format(DateTime.now()),
    );
    try {
      if (widget.editingMember == null) {
        await _service.addMember(member);
      } else {
        await _service.updateMember(member);
      }
      if (!mounted) return;
      Navigator.pop(context, true);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(widget.editingMember == null ? 'Register Member' : 'Edit Member')),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            CustomTextField(
              controller: _name,
              label: 'Full Name *',
              validator: (v) => (v == null || v.trim().isEmpty) ? 'Name is required' : null,
            ),
            const SizedBox(height: 12),
            CustomTextField(
              controller: _email,
              label: 'Email Address *',
              keyboardType: TextInputType.emailAddress,
              validator: (v) => (v == null || !v.contains('@')) ? 'Enter a valid email' : null,
            ),
            const SizedBox(height: 12),
            CustomTextField(
              controller: _phone,
              label: 'Phone Number *',
              keyboardType: TextInputType.phone,
              validator: (v) => (v == null || v.trim().length < 7) ? 'Enter a valid phone number' : null,
            ),
            const SizedBox(height: 12),
            CustomTextField(controller: _department, label: 'Department'),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: _save,
              child: Text(widget.editingMember == null ? 'Save Member' : 'Update Member'),
            ),
          ],
        ),
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/issue_book_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../models/book.dart';
import '../models/member.dart';
import '../services/book_service.dart';
import '../services/borrowing_service.dart';
import '../services/member_service.dart';

class IssueBookScreen extends StatefulWidget {
  final int? initialBookId;
  const IssueBookScreen({super.key, this.initialBookId});

  @override
  State<IssueBookScreen> createState() => _IssueBookScreenState();
}

class _IssueBookScreenState extends State<IssueBookScreen> {
  final _bookService = BookService();
  final _memberService = MemberService();
  final _borrowingService = BorrowingService();

  List<Book> _books = [];
  List<Member> _members = [];
  int? _selectedBookId;
  int? _selectedMemberId;
  DateTime _issueDate = DateTime.now();
  DateTime _dueDate = DateTime.now().add(const Duration(days: 14));

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final books = await _bookService.getAllBooks();
    final members = await _memberService.getAllMembers();
    if (!mounted) return;
    setState(() {
      _books = books;
      _members = members;
      _selectedBookId = widget.initialBookId ?? (books.isNotEmpty ? books.first.id : null);
      _selectedMemberId = members.isNotEmpty ? members.first.id : null;
    });
  }

  Future<void> _issue() async {
    if (_selectedBookId == null || _selectedMemberId == null) return;
    try {
      await _borrowingService.issueBook(
        bookId: _selectedBookId!,
        memberId: _selectedMemberId!,
        issueDate: _issueDate,
        dueDate: _dueDate,
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Book issued successfully.')),
      );
      Navigator.pop(context, true);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final fmt = DateFormat('yyyy-MM-dd');
    return Scaffold(
      appBar: AppBar(title: const Text('Issue Book')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          DropdownButtonFormField<int>(
            value: _selectedMemberId,
            decoration: const InputDecoration(labelText: 'Select Member'),
            items: _members
                .map((m) => DropdownMenuItem(value: m.id, child: Text('\${m.name} (#\${m.id})')))
                .toList(),
            onChanged: (v) => setState(() => _selectedMemberId = v),
          ),
          const SizedBox(height: 14),
          DropdownButtonFormField<int>(
            value: _selectedBookId,
            decoration: const InputDecoration(labelText: 'Select Book'),
            items: _books
                .map((b) => DropdownMenuItem(
                      value: b.id,
                      child: Text('\${b.title} (\${b.availableCopies}/\${b.totalCopies})'),
                    ))
                .toList(),
            onChanged: (v) => setState(() => _selectedBookId = v),
          ),
          const SizedBox(height: 14),
          ListTile(
            title: const Text('Issue Date'),
            subtitle: Text(fmt.format(_issueDate)),
            trailing: const Icon(Icons.calendar_today),
            onTap: () async {
              final picked = await showDatePicker(
                context: context,
                initialDate: _issueDate,
                firstDate: DateTime(2020),
                lastDate: DateTime(2035),
              );
              if (picked != null) setState(() => _issueDate = picked);
            },
          ),
          ListTile(
            title: const Text('Due Date'),
            subtitle: Text(fmt.format(_dueDate)),
            trailing: const Icon(Icons.event),
            onTap: () async {
              final picked = await showDatePicker(
                context: context,
                initialDate: _dueDate,
                firstDate: _issueDate,
                lastDate: DateTime(2035),
              );
              if (picked != null) setState(() => _dueDate = picked);
            },
          ),
          const SizedBox(height: 24),
          ElevatedButton(onPressed: _issue, child: const Text('Confirm Issue Book')),
        ],
      ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/return_book_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/borrowing.dart';
import '../services/borrowing_service.dart';
import '../theme/app_theme.dart';

class ReturnBookScreen extends StatefulWidget {
  const ReturnBookScreen({super.key});

  @override
  State<ReturnBookScreen> createState() => _ReturnBookScreenState();
}

class _ReturnBookScreenState extends State<ReturnBookScreen> {
  final _service = BorrowingService();
  List<Borrowing> _active = [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final rows = await _service.getActiveBorrowings();
    if (mounted) setState(() => _active = rows);
  }

  Future<void> _returnBook(Borrowing item) async {
    try {
      await _service.returnBook(item.id!);
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Returned "\${item.bookTitle}".')),
      );
      _load();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Return Book')),
      body: _active.isEmpty
          ? const Center(child: Text('No active borrowings awaiting return.'))
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _active.length,
              itemBuilder: (_, i) {
                final b = _active[i];
                return Card(
                  margin: const EdgeInsets.only(bottom: 12),
                  child: ListTile(
                    title: Text(b.bookTitle ?? 'Book #\${b.bookId}', style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Text('\${b.memberName ?? "Member"} · Issued \${b.issueDate} · Due \${b.dueDate}'),
                    trailing: FilledButton(
                      style: FilledButton.styleFrom(backgroundColor: AppTheme.secondary),
                      onPressed: () => _returnBook(b),
                      child: const Text('Return'),
                    ),
                  ),
                );
              },
            ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/borrowing_history_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/borrowing.dart';
import '../services/borrowing_service.dart';
import '../theme/app_theme.dart';

class BorrowingHistoryScreen extends StatefulWidget {
  final VoidCallback? onDataChanged;
  const BorrowingHistoryScreen({super.key, this.onDataChanged});

  @override
  State<BorrowingHistoryScreen> createState() => _BorrowingHistoryScreenState();
}

class _BorrowingHistoryScreenState extends State<BorrowingHistoryScreen> {
  final _service = BorrowingService();
  List<Borrowing> _records = [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final rows = await _service.getAllBorrowings();
    if (mounted) setState(() => _records = rows);
  }

  Color _statusColor(String status) {
    if (status == 'Returned') return AppTheme.success;
    if (status == 'Overdue') return AppTheme.warning;
    return AppTheme.primary;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Borrowing History')),
      body: _records.isEmpty
          ? const Center(child: Text('No borrowing transactions recorded yet.'))
          : RefreshIndicator(
              onRefresh: _load,
              child: ListView.builder(
                padding: const EdgeInsets.all(16),
                itemCount: _records.length,
                itemBuilder: (_, i) {
                  final b = _records[i];
                  return Card(
                    margin: const EdgeInsets.only(bottom: 10),
                    child: ListTile(
                      title: Text(b.bookTitle ?? 'Book #\${b.bookId}', style: const TextStyle(fontWeight: FontWeight.w700)),
                      subtitle: Text(
                        '\${b.memberName ?? "Member"}\\nIssued \${b.issueDate} · Due \${b.dueDate}\${b.returnDate != null ? " · Returned \${b.returnDate}" : ""}',
                      ),
                      isThreeLine: true,
                      trailing: Text(
                        b.displayStatus,
                        style: TextStyle(
                          fontWeight: FontWeight.w700,
                          color: _statusColor(b.displayStatus),
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),
    );
  }
}
`,
  },
  {
    path: 'lib/screens/search_screen.dart',
    group: 'Screens',
    content: `import 'package:flutter/material.dart';
import '../models/book.dart';
import '../services/book_service.dart';
import '../widgets/book_card.dart';
import 'book_details_screen.dart';

class SearchScreen extends StatefulWidget {
  const SearchScreen({super.key});

  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  final _service = BookService();
  final _queryCtrl = TextEditingController();
  bool? _availableOnly;
  List<Book> _results = [];

  @override
  void initState() {
    super.initState();
    _search();
  }

  Future<void> _search() async {
    final rows = await _service.searchBooks(_queryCtrl.text, availableOnly: _availableOnly);
    if (mounted) setState(() => _results = rows);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Search Books')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              children: [
                TextField(
                  controller: _queryCtrl,
                  onChanged: (_) => _search(),
                  decoration: const InputDecoration(
                    hintText: 'Title, author, or ISBN...',
                    prefixIcon: Icon(Icons.search),
                  ),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    FilterChip(
                      label: const Text('All'),
                      selected: _availableOnly == null,
                      onSelected: (_) {
                        setState(() => _availableOnly = null);
                        _search();
                      },
                    ),
                    const SizedBox(width: 8),
                    FilterChip(
                      label: const Text('Available'),
                      selected: _availableOnly == true,
                      onSelected: (_) {
                        setState(() => _availableOnly = true);
                        _search();
                      },
                    ),
                    const SizedBox(width: 8),
                    FilterChip(
                      label: const Text('Borrowed Out'),
                      selected: _availableOnly == false,
                      onSelected: (_) {
                        setState(() => _availableOnly = false);
                        _search();
                      },
                    ),
                  ],
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: _results.length,
              itemBuilder: (_, i) {
                final b = _results[i];
                return BookCard(
                  book: b,
                  onTap: () => Navigator.push(
                    context,
                    MaterialPageRoute(builder: (_) => BookDetailsScreen(bookId: b.id!)),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
`,
  },
];
