\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{resume}[2026/12/27 IntelliStream resume, adapted from Resume-NG by Feng Kaiyu]

\LoadClass[UTF8,zihao=5]{ctexart}
\RequirePackage[a4paper,margin=1cm]{geometry}
\RequirePackage{graphicx}
\RequirePackage{enumitem}
\RequirePackage[hidelinks]{hyperref}

\pagestyle{empty}
\setlength{\parindent}{0pt}
\linespread{1.27}
\urlstyle{same}
\setlist[itemize]{leftmargin=1.35em,labelsep=.45em,nosep}
\ctexset{
  section={
    numbering=false,
    format=\raggedright\zihao{4}\sffamily\bfseries,
    beforeskip=6pt,
    afterskip=5pt,
    aftertitle=\par\nobreak\vspace{2pt}\hrule
  }
}

\newcommand{\sep}{\enspace\textbar\enspace}

\newcommand{\ResumeTitle}[2]{%
  \hypersetup{pdftitle={#1的简历},pdfauthor={#1}}%
  \makebox[\linewidth][c]{%
    \begin{minipage}[c]{.70\linewidth}
      \centering
      {\zihao{-2}\bfseries\ziju{.25}#1\par}
      \vspace{3pt}
      #2
    \end{minipage}%
  }%
  \IfFileExists{photo.png}{%
    \llap{\raisebox{-.45\height}{%
      \includegraphics[width=2.5cm,height=2.5cm,keepaspectratio]{photo.png}%
    }\hspace{.3cm}}%
  }{}%
  \par
}

\newcounter{resumeitem}
\newcommand{\ResumeItem}[3]{%
  \par\addvspace{3pt}
  \stepcounter{resumeitem}%
  \pdfbookmark[2]{#1}{item.\arabic{resumeitem}}%
  {\zihao{-4}\textsf{\textbf{#1}}\sep #2\hfill\mbox{#3}\par}%
  \nobreak
}

\newenvironment{ResumeColumn}[2]
  {\begin{minipage}[t]{#1}\section{#2}\zihao{-5}}
  {\end{minipage}}
