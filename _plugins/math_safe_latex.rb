# frozen_string_literal: true

require "bibtex"
require "latex/decode"

class MathSafeLatex < BibTeX::Filter
  MATH = /(?<!\\)(\$\$.*?(?<!\\)\$\$|\$.+?(?<!\\)\$)/m

  def apply(value)
    value.to_s.split(MATH).map.with_index do |part, index|
      if index.even?
        LaTeX.decode(part)
      elsif part.start_with?("$$")
        part
      else
        "<span>$#{part}$</span>"
      end
    end.join
  end
end
