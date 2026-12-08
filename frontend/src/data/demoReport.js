export const DEMO_REPORT = {
  exam_title: "CS-301: Operating Systems — Midterm Assessment",
  total_obtained: 25.5,
  total_max: 45,
  evaluations: [
    {
      q_no: "1",
      question_text:
        "Explain how paging translates a virtual address into a physical address, and state the role of the TLB.",
      transcribed_answer:
        "Virtual addresses are split into a page number (p) and page offset (d). The MMU looks up the page number in the page table to find the corresponding physical frame number (f), then combines f with offset d to form the physical address. The TLB (Translation Lookaside Buffer) is a fast associative hardware cache storing recent page-to-frame mappings to avoid extra memory lookups.",
      marks_obtained: 10,
      max_marks: 10,
      breakdown: [
        {
          criterion: "Virtual address decomposition (page number & offset)",
          marks_awarded: 3,
          max_marks: 3,
          reason: "Accurately identified page number (p) and offset (d) split.",
        },
        {
          criterion: "Page table lookup & frame recombination",
          marks_awarded: 4,
          max_marks: 4,
          reason: "Clearly explained mapping p to frame f and preserving offset d.",
        },
        {
          criterion: "Role of Translation Lookaside Buffer (TLB)",
          marks_awarded: 3,
          max_marks: 3,
          reason: "Correctly described TLB as a hardware cache reducing memory access overhead.",
        },
      ],
    },
    {
      q_no: "2",
      question_text:
        "Compare preemptive and non-preemptive CPU scheduling with one advantage and one disadvantage of each.",
      transcribed_answer:
        "In preemptive scheduling, the OS can interrupt a running process and move it back to the ready queue, which improves responsiveness for interactive tasks. However, it adds context-switch overhead. Non-preemptive scheduling lets a process run until it finishes or blocks, so it is simpler to implement.",
      marks_obtained: 6.5,
      max_marks: 10,
      breakdown: [
        {
          criterion: "Core definitions of both scheduling modes",
          marks_awarded: 4,
          max_marks: 4,
          reason: "Correctly contrasted OS interruption vs. run-to-completion/block.",
        },
        {
          criterion: "Advantage & disadvantage of preemptive scheduling",
          marks_awarded: 2,
          max_marks: 3,
          reason: "Gave responsiveness and context-switch cost; omitted synchronization race risk.",
        },
        {
          criterion: "Advantage & disadvantage of non-preemptive scheduling",
          marks_awarded: 0.5,
          max_marks: 3,
          reason: "Stated simplicity advantage but missed convoy effect / starvation disadvantage.",
        },
      ],
    },
    {
      q_no: "3",
      question_text:
        "List the four Coffman conditions for deadlock and explain how breaking Hold and Wait prevents deadlocks.",
      transcribed_answer: "",
      marks_obtained: 0,
      max_marks: 10,
      breakdown: [
        {
          criterion: "Four Coffman conditions",
          marks_awarded: 0,
          max_marks: 5,
          reason: "Question was left unattempted in the answer booklet.",
        },
        {
          criterion: "Breaking Hold and Wait strategy",
          marks_awarded: 0,
          max_marks: 5,
          reason: "No response provided.",
        },
      ],
    },
    {
      q_no: "4",
      question_text:
        "Distinguish between a process and a thread in terms of memory space and context-switching cost.",
      transcribed_answer:
        "A process has its own isolated virtual address space, whereas threads within the same process share code, heap, and open files while keeping separate stacks and registers. Because threads share memory mappings, switching between threads in the same process is significantly faster than switching processes since page tables do not need to be flushed.",
      marks_obtained: 9,
      max_marks: 10,
      breakdown: [
        {
          criterion: "Memory space & resource sharing comparison",
          marks_awarded: 5,
          max_marks: 5,
          reason: "Accurately detailed shared heap/code vs. private stack and registers.",
        },
        {
          criterion: "Context-switching cost analysis",
          marks_awarded: 4,
          max_marks: 5,
          reason: "Explained page-table/TLB preservation; slight omission of kernel vs user-level thread nuance.",
        },
      ],
    },
    {
      q_no: "5",
      question_text:
        "Define Belady's Anomaly and name one page replacement algorithm that exhibits it.",
      transcribed_answer:
        "Belady's Anomaly occurs when increasing CPU clock speed causes more disk interrupts. LRU exhibits this behavior.",
      marks_obtained: 0,
      max_marks: 5,
      breakdown: [
        {
          criterion: "Definition of Belady's Anomaly",
          marks_awarded: 0,
          max_marks: 3,
          reason: "Incorrect definition; it refers to more page faults when allocating more memory frames.",
        },
        {
          criterion: "Example algorithm (FIFO)",
          marks_awarded: 0,
          max_marks: 2,
          reason: "LRU is a stack algorithm and does not suffer from Belady's Anomaly; FIFO does.",
        },
      ],
    },
  ],
};
