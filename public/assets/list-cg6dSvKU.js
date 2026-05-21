!(function() {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
    e.SENTRY_RELEASE = { id: "desktop@1.15.6" };
  } catch (e2) {
  }
})();
;
{
  try {
    (function() {
      var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d995913d-d629-49d7-9001-f5b1f59f57cf", e._sentryDebugIdIdentifier = "sentry-dbid-d995913d-d629-49d7-9001-f5b1f59f57cf");
    })();
  } catch (e) {
  }
}
;
import { m as createSignal, G as untrack, F as mergeProps, a2 as createResource, a as createMemo, d as createEffect, D as on, a7 as delegateEvents, U as insert, c as createComponent, S as Show, e as createRenderEffect, ac as classList, a8 as use, aj as For, K as memo, a4 as setAttribute, V as template } from "./styles-BZKTc4PG.js";
import { bv as u$1, bw as getDefaultExportFromCjs, bx as access, h as createStore, by as C, bz as i, x as useI18n, I as Icon, aV as TextField, y as IconButton, m as makeEventListener } from "./main-BQyR2HnL.js";
function m(...a) {
  return u$1(o$1, a, p);
}
var o$1 = (a, e) => a.map(e), p = (a) => (e, t2, r) => ({ done: false, hasNext: true, next: a(e, t2, r) });
function u(...a) {
  return u$1(o, a, l);
}
var o = (a, r) => a.flatMap(r), l = (a) => (r, t2, y) => {
  let n = a(r, t2, y);
  return Array.isArray(n) ? { done: false, hasNext: true, hasMany: true, next: n } : { done: false, hasNext: true, next: n };
};
function t(...r) {
  return u$1(Object.entries, r);
}
var fuzzysort$2 = { exports: {} };
var fuzzysort$1 = fuzzysort$2.exports;
var hasRequiredFuzzysort;
function requireFuzzysort() {
  if (hasRequiredFuzzysort) return fuzzysort$2.exports;
  hasRequiredFuzzysort = 1;
  (function(module) {
    ((root, UMD) => {
      if (module.exports) module.exports = UMD();
      else root["fuzzysort"] = UMD();
    })(fuzzysort$1, (_) => {
      var single = (search, target) => {
        if (!search || !target) return NULL;
        var preparedSearch = getPreparedSearch(search);
        if (!isPrepared(target)) target = getPrepared(target);
        var searchBitflags = preparedSearch.bitflags;
        if ((searchBitflags & target._bitflags) !== searchBitflags) return NULL;
        return algorithm(preparedSearch, target);
      };
      var go = (search, targets, options) => {
        if (!search) return options?.all ? all(targets, options) : noResults;
        var preparedSearch = getPreparedSearch(search);
        var searchBitflags = preparedSearch.bitflags;
        var containsSpace = preparedSearch.containsSpace;
        var threshold = denormalizeScore(options?.threshold || 0);
        var limit = options?.limit || INFINITY;
        var resultsLen = 0;
        var limitedCount = 0;
        var targetsLen = targets.length;
        function push_result(result2) {
          if (resultsLen < limit) {
            q.add(result2);
            ++resultsLen;
          } else {
            ++limitedCount;
            if (result2._score > q.peek()._score) q.replaceTop(result2);
          }
        }
        if (options?.key) {
          var key = options.key;
          for (var i2 = 0; i2 < targetsLen; ++i2) {
            var obj = targets[i2];
            var target = getValue(obj, key);
            if (!target) continue;
            if (!isPrepared(target)) target = getPrepared(target);
            if ((searchBitflags & target._bitflags) !== searchBitflags) continue;
            var result = algorithm(preparedSearch, target);
            if (result === NULL) continue;
            if (result._score < threshold) continue;
            result.obj = obj;
            push_result(result);
          }
        } else if (options?.keys) {
          var keys = options.keys;
          var keysLen = keys.length;
          outer: for (var i2 = 0; i2 < targetsLen; ++i2) {
            var obj = targets[i2];
            {
              var keysBitflags = 0;
              for (var keyI = 0; keyI < keysLen; ++keyI) {
                var key = keys[keyI];
                var target = getValue(obj, key);
                if (!target) {
                  tmpTargets[keyI] = noTarget;
                  continue;
                }
                if (!isPrepared(target)) target = getPrepared(target);
                tmpTargets[keyI] = target;
                keysBitflags |= target._bitflags;
              }
              if ((searchBitflags & keysBitflags) !== searchBitflags) continue;
            }
            if (containsSpace) for (let i3 = 0; i3 < preparedSearch.spaceSearches.length; i3++) keysSpacesBestScores[i3] = NEGATIVE_INFINITY;
            for (var keyI = 0; keyI < keysLen; ++keyI) {
              target = tmpTargets[keyI];
              if (target === noTarget) {
                tmpResults[keyI] = noTarget;
                continue;
              }
              tmpResults[keyI] = algorithm(
                preparedSearch,
                target,
                /*allowSpaces=*/
                false,
                /*allowPartialMatch=*/
                containsSpace
              );
              if (tmpResults[keyI] === NULL) {
                tmpResults[keyI] = noTarget;
                continue;
              }
              if (containsSpace) for (let i3 = 0; i3 < preparedSearch.spaceSearches.length; i3++) {
                if (allowPartialMatchScores[i3] > -1e3) {
                  if (keysSpacesBestScores[i3] > NEGATIVE_INFINITY) {
                    var tmp = (keysSpacesBestScores[i3] + allowPartialMatchScores[i3]) / 4;
                    if (tmp > keysSpacesBestScores[i3]) keysSpacesBestScores[i3] = tmp;
                  }
                }
                if (allowPartialMatchScores[i3] > keysSpacesBestScores[i3]) keysSpacesBestScores[i3] = allowPartialMatchScores[i3];
              }
            }
            if (containsSpace) {
              for (let i3 = 0; i3 < preparedSearch.spaceSearches.length; i3++) {
                if (keysSpacesBestScores[i3] === NEGATIVE_INFINITY) continue outer;
              }
            } else {
              var hasAtLeast1Match = false;
              for (let i3 = 0; i3 < keysLen; i3++) {
                if (tmpResults[i3]._score !== NEGATIVE_INFINITY) {
                  hasAtLeast1Match = true;
                  break;
                }
              }
              if (!hasAtLeast1Match) continue;
            }
            var objResults = new KeysResult(keysLen);
            for (let i3 = 0; i3 < keysLen; i3++) {
              objResults[i3] = tmpResults[i3];
            }
            if (containsSpace) {
              var score = 0;
              for (let i3 = 0; i3 < preparedSearch.spaceSearches.length; i3++) score += keysSpacesBestScores[i3];
            } else {
              var score = NEGATIVE_INFINITY;
              for (let i3 = 0; i3 < keysLen; i3++) {
                var result = objResults[i3];
                if (result._score > -1e3) {
                  if (score > NEGATIVE_INFINITY) {
                    var tmp = (score + result._score) / 4;
                    if (tmp > score) score = tmp;
                  }
                }
                if (result._score > score) score = result._score;
              }
            }
            objResults.obj = obj;
            objResults._score = score;
            if (options?.scoreFn) {
              score = options.scoreFn(objResults);
              if (!score) continue;
              score = denormalizeScore(score);
              objResults._score = score;
            }
            if (score < threshold) continue;
            push_result(objResults);
          }
        } else {
          for (var i2 = 0; i2 < targetsLen; ++i2) {
            var target = targets[i2];
            if (!target) continue;
            if (!isPrepared(target)) target = getPrepared(target);
            if ((searchBitflags & target._bitflags) !== searchBitflags) continue;
            var result = algorithm(preparedSearch, target);
            if (result === NULL) continue;
            if (result._score < threshold) continue;
            push_result(result);
          }
        }
        if (resultsLen === 0) return noResults;
        var results = new Array(resultsLen);
        for (var i2 = resultsLen - 1; i2 >= 0; --i2) results[i2] = q.poll();
        results.total = resultsLen + limitedCount;
        return results;
      };
      var highlight = (result, open = "<b>", close = "</b>") => {
        var callback = typeof open === "function" ? open : void 0;
        var target = result.target;
        var targetLen = target.length;
        var indexes = result.indexes;
        var highlighted = "";
        var matchI = 0;
        var indexesI = 0;
        var opened = false;
        var parts = [];
        for (var i2 = 0; i2 < targetLen; ++i2) {
          var char = target[i2];
          if (indexes[indexesI] === i2) {
            ++indexesI;
            if (!opened) {
              opened = true;
              if (callback) {
                parts.push(highlighted);
                highlighted = "";
              } else {
                highlighted += open;
              }
            }
            if (indexesI === indexes.length) {
              if (callback) {
                highlighted += char;
                parts.push(callback(highlighted, matchI++));
                highlighted = "";
                parts.push(target.substr(i2 + 1));
              } else {
                highlighted += char + close + target.substr(i2 + 1);
              }
              break;
            }
          } else {
            if (opened) {
              opened = false;
              if (callback) {
                parts.push(callback(highlighted, matchI++));
                highlighted = "";
              } else {
                highlighted += close;
              }
            }
          }
          highlighted += char;
        }
        return callback ? parts : highlighted;
      };
      var prepare = (target) => {
        if (typeof target === "number") target = "" + target;
        else if (typeof target !== "string") target = "";
        var info = prepareLowerInfo(target);
        return new_result(target, { _targetLower: info._lower, _targetLowerCodes: info.lowerCodes, _bitflags: info.bitflags });
      };
      var cleanup = () => {
        preparedCache.clear();
        preparedSearchCache.clear();
      };
      class Result {
        get ["indexes"]() {
          return this._indexes.slice(0, this._indexes.len).sort((a, b) => a - b);
        }
        set ["indexes"](indexes) {
          return this._indexes = indexes;
        }
        ["highlight"](open, close) {
          return highlight(this, open, close);
        }
        get ["score"]() {
          return normalizeScore(this._score);
        }
        set ["score"](score) {
          this._score = denormalizeScore(score);
        }
      }
      class KeysResult extends Array {
        get ["score"]() {
          return normalizeScore(this._score);
        }
        set ["score"](score) {
          this._score = denormalizeScore(score);
        }
      }
      var new_result = (target, options) => {
        const result = new Result();
        result["target"] = target;
        result["obj"] = options.obj ?? NULL;
        result._score = options._score ?? NEGATIVE_INFINITY;
        result._indexes = options._indexes ?? [];
        result._targetLower = options._targetLower ?? "";
        result._targetLowerCodes = options._targetLowerCodes ?? NULL;
        result._nextBeginningIndexes = options._nextBeginningIndexes ?? NULL;
        result._bitflags = options._bitflags ?? 0;
        return result;
      };
      var normalizeScore = (score) => {
        if (score === NEGATIVE_INFINITY) return 0;
        if (score > 1) return score;
        return Math.E ** (((-score + 1) ** 0.04307 - 1) * -2);
      };
      var denormalizeScore = (normalizedScore) => {
        if (normalizedScore === 0) return NEGATIVE_INFINITY;
        if (normalizedScore > 1) return normalizedScore;
        return 1 - Math.pow(Math.log(normalizedScore) / -2 + 1, 1 / 0.04307);
      };
      var prepareSearch = (search) => {
        if (typeof search === "number") search = "" + search;
        else if (typeof search !== "string") search = "";
        search = search.trim();
        var info = prepareLowerInfo(search);
        var spaceSearches = [];
        if (info.containsSpace) {
          var searches = search.split(/\s+/);
          searches = [...new Set(searches)];
          for (var i2 = 0; i2 < searches.length; i2++) {
            if (searches[i2] === "") continue;
            var _info = prepareLowerInfo(searches[i2]);
            spaceSearches.push({ lowerCodes: _info.lowerCodes, _lower: searches[i2].toLowerCase(), containsSpace: false });
          }
        }
        return { lowerCodes: info.lowerCodes, _lower: info._lower, containsSpace: info.containsSpace, bitflags: info.bitflags, spaceSearches };
      };
      var getPrepared = (target) => {
        if (target.length > 999) return prepare(target);
        var targetPrepared = preparedCache.get(target);
        if (targetPrepared !== void 0) return targetPrepared;
        targetPrepared = prepare(target);
        preparedCache.set(target, targetPrepared);
        return targetPrepared;
      };
      var getPreparedSearch = (search) => {
        if (search.length > 999) return prepareSearch(search);
        var searchPrepared = preparedSearchCache.get(search);
        if (searchPrepared !== void 0) return searchPrepared;
        searchPrepared = prepareSearch(search);
        preparedSearchCache.set(search, searchPrepared);
        return searchPrepared;
      };
      var all = (targets, options) => {
        var results = [];
        results.total = targets.length;
        var limit = options?.limit || INFINITY;
        if (options?.key) {
          for (var i2 = 0; i2 < targets.length; i2++) {
            var obj = targets[i2];
            var target = getValue(obj, options.key);
            if (target == NULL) continue;
            if (!isPrepared(target)) target = getPrepared(target);
            var result = new_result(target.target, { _score: target._score, obj });
            results.push(result);
            if (results.length >= limit) return results;
          }
        } else if (options?.keys) {
          for (var i2 = 0; i2 < targets.length; i2++) {
            var obj = targets[i2];
            var objResults = new KeysResult(options.keys.length);
            for (var keyI = options.keys.length - 1; keyI >= 0; --keyI) {
              var target = getValue(obj, options.keys[keyI]);
              if (!target) {
                objResults[keyI] = noTarget;
                continue;
              }
              if (!isPrepared(target)) target = getPrepared(target);
              target._score = NEGATIVE_INFINITY;
              target._indexes.len = 0;
              objResults[keyI] = target;
            }
            objResults.obj = obj;
            objResults._score = NEGATIVE_INFINITY;
            results.push(objResults);
            if (results.length >= limit) return results;
          }
        } else {
          for (var i2 = 0; i2 < targets.length; i2++) {
            var target = targets[i2];
            if (target == NULL) continue;
            if (!isPrepared(target)) target = getPrepared(target);
            target._score = NEGATIVE_INFINITY;
            target._indexes.len = 0;
            results.push(target);
            if (results.length >= limit) return results;
          }
        }
        return results;
      };
      var algorithm = (preparedSearch, prepared, allowSpaces = false, allowPartialMatch = false) => {
        if (allowSpaces === false && preparedSearch.containsSpace) return algorithmSpaces(preparedSearch, prepared, allowPartialMatch);
        var searchLower = preparedSearch._lower;
        var searchLowerCodes = preparedSearch.lowerCodes;
        var searchLowerCode = searchLowerCodes[0];
        var targetLowerCodes = prepared._targetLowerCodes;
        var searchLen = searchLowerCodes.length;
        var targetLen = targetLowerCodes.length;
        var searchI = 0;
        var targetI = 0;
        var matchesSimpleLen = 0;
        for (; ; ) {
          var isMatch = searchLowerCode === targetLowerCodes[targetI];
          if (isMatch) {
            matchesSimple[matchesSimpleLen++] = targetI;
            ++searchI;
            if (searchI === searchLen) break;
            searchLowerCode = searchLowerCodes[searchI];
          }
          ++targetI;
          if (targetI >= targetLen) return NULL;
        }
        var searchI = 0;
        var successStrict = false;
        var matchesStrictLen = 0;
        var nextBeginningIndexes = prepared._nextBeginningIndexes;
        if (nextBeginningIndexes === NULL) nextBeginningIndexes = prepared._nextBeginningIndexes = prepareNextBeginningIndexes(prepared.target);
        targetI = matchesSimple[0] === 0 ? 0 : nextBeginningIndexes[matchesSimple[0] - 1];
        var backtrackCount = 0;
        if (targetI !== targetLen) for (; ; ) {
          if (targetI >= targetLen) {
            if (searchI <= 0) break;
            ++backtrackCount;
            if (backtrackCount > 200) break;
            --searchI;
            var lastMatch = matchesStrict[--matchesStrictLen];
            targetI = nextBeginningIndexes[lastMatch];
          } else {
            var isMatch = searchLowerCodes[searchI] === targetLowerCodes[targetI];
            if (isMatch) {
              matchesStrict[matchesStrictLen++] = targetI;
              ++searchI;
              if (searchI === searchLen) {
                successStrict = true;
                break;
              }
              ++targetI;
            } else {
              targetI = nextBeginningIndexes[targetI];
            }
          }
        }
        var substringIndex = searchLen <= 1 ? -1 : prepared._targetLower.indexOf(searchLower, matchesSimple[0]);
        var isSubstring = !!~substringIndex;
        var isSubstringBeginning = !isSubstring ? false : substringIndex === 0 || prepared._nextBeginningIndexes[substringIndex - 1] === substringIndex;
        if (isSubstring && !isSubstringBeginning) {
          for (var i2 = 0; i2 < nextBeginningIndexes.length; i2 = nextBeginningIndexes[i2]) {
            if (i2 <= substringIndex) continue;
            for (var s = 0; s < searchLen; s++) if (searchLowerCodes[s] !== prepared._targetLowerCodes[i2 + s]) break;
            if (s === searchLen) {
              substringIndex = i2;
              isSubstringBeginning = true;
              break;
            }
          }
        }
        var calculateScore = (matches) => {
          var score2 = 0;
          var extraMatchGroupCount = 0;
          for (var i3 = 1; i3 < searchLen; ++i3) {
            if (matches[i3] - matches[i3 - 1] !== 1) {
              score2 -= matches[i3];
              ++extraMatchGroupCount;
            }
          }
          var unmatchedDistance = matches[searchLen - 1] - matches[0] - (searchLen - 1);
          score2 -= (12 + unmatchedDistance) * extraMatchGroupCount;
          if (matches[0] !== 0) score2 -= matches[0] * matches[0] * 0.2;
          if (!successStrict) {
            score2 *= 1e3;
          } else {
            var uniqueBeginningIndexes = 1;
            for (var i3 = nextBeginningIndexes[0]; i3 < targetLen; i3 = nextBeginningIndexes[i3]) ++uniqueBeginningIndexes;
            if (uniqueBeginningIndexes > 24) score2 *= (uniqueBeginningIndexes - 24) * 10;
          }
          score2 -= (targetLen - searchLen) / 2;
          if (isSubstring) score2 /= 1 + searchLen * searchLen * 1;
          if (isSubstringBeginning) score2 /= 1 + searchLen * searchLen * 1;
          score2 -= (targetLen - searchLen) / 2;
          return score2;
        };
        if (!successStrict) {
          if (isSubstring) for (var i2 = 0; i2 < searchLen; ++i2) matchesSimple[i2] = substringIndex + i2;
          var matchesBest = matchesSimple;
          var score = calculateScore(matchesBest);
        } else {
          if (isSubstringBeginning) {
            for (var i2 = 0; i2 < searchLen; ++i2) matchesSimple[i2] = substringIndex + i2;
            var matchesBest = matchesSimple;
            var score = calculateScore(matchesSimple);
          } else {
            var matchesBest = matchesStrict;
            var score = calculateScore(matchesStrict);
          }
        }
        prepared._score = score;
        for (var i2 = 0; i2 < searchLen; ++i2) prepared._indexes[i2] = matchesBest[i2];
        prepared._indexes.len = searchLen;
        const result = new Result();
        result.target = prepared.target;
        result._score = prepared._score;
        result._indexes = prepared._indexes;
        return result;
      };
      var algorithmSpaces = (preparedSearch, target, allowPartialMatch) => {
        var seen_indexes = /* @__PURE__ */ new Set();
        var score = 0;
        var result = NULL;
        var first_seen_index_last_search = 0;
        var searches = preparedSearch.spaceSearches;
        var searchesLen = searches.length;
        var changeslen = 0;
        var resetNextBeginningIndexes = () => {
          for (let i3 = changeslen - 1; i3 >= 0; i3--) target._nextBeginningIndexes[nextBeginningIndexesChanges[i3 * 2 + 0]] = nextBeginningIndexesChanges[i3 * 2 + 1];
        };
        var hasAtLeast1Match = false;
        for (var i2 = 0; i2 < searchesLen; ++i2) {
          allowPartialMatchScores[i2] = NEGATIVE_INFINITY;
          var search = searches[i2];
          result = algorithm(search, target);
          if (allowPartialMatch) {
            if (result === NULL) continue;
            hasAtLeast1Match = true;
          } else {
            if (result === NULL) {
              resetNextBeginningIndexes();
              return NULL;
            }
          }
          var isTheLastSearch = i2 === searchesLen - 1;
          if (!isTheLastSearch) {
            var indexes = result._indexes;
            var indexesIsConsecutiveSubstring = true;
            for (let i3 = 0; i3 < indexes.len - 1; i3++) {
              if (indexes[i3 + 1] - indexes[i3] !== 1) {
                indexesIsConsecutiveSubstring = false;
                break;
              }
            }
            if (indexesIsConsecutiveSubstring) {
              var newBeginningIndex = indexes[indexes.len - 1] + 1;
              var toReplace = target._nextBeginningIndexes[newBeginningIndex - 1];
              for (let i3 = newBeginningIndex - 1; i3 >= 0; i3--) {
                if (toReplace !== target._nextBeginningIndexes[i3]) break;
                target._nextBeginningIndexes[i3] = newBeginningIndex;
                nextBeginningIndexesChanges[changeslen * 2 + 0] = i3;
                nextBeginningIndexesChanges[changeslen * 2 + 1] = toReplace;
                changeslen++;
              }
            }
          }
          score += result._score / searchesLen;
          allowPartialMatchScores[i2] = result._score / searchesLen;
          if (result._indexes[0] < first_seen_index_last_search) {
            score -= (first_seen_index_last_search - result._indexes[0]) * 2;
          }
          first_seen_index_last_search = result._indexes[0];
          for (var j = 0; j < result._indexes.len; ++j) seen_indexes.add(result._indexes[j]);
        }
        if (allowPartialMatch && !hasAtLeast1Match) return NULL;
        resetNextBeginningIndexes();
        var allowSpacesResult = algorithm(
          preparedSearch,
          target,
          /*allowSpaces=*/
          true
        );
        if (allowSpacesResult !== NULL && allowSpacesResult._score > score) {
          if (allowPartialMatch) {
            for (var i2 = 0; i2 < searchesLen; ++i2) {
              allowPartialMatchScores[i2] = allowSpacesResult._score / searchesLen;
            }
          }
          return allowSpacesResult;
        }
        if (allowPartialMatch) result = target;
        result._score = score;
        var i2 = 0;
        for (let index of seen_indexes) result._indexes[i2++] = index;
        result._indexes.len = i2;
        return result;
      };
      var remove_accents = (str) => str.replace(new RegExp("\\p{Script=Latin}+", "gu"), (match) => match.normalize("NFD")).replace(/[\u0300-\u036f]/g, "");
      var prepareLowerInfo = (str) => {
        str = remove_accents(str);
        var strLen = str.length;
        var lower = str.toLowerCase();
        var lowerCodes = [];
        var bitflags = 0;
        var containsSpace = false;
        for (var i2 = 0; i2 < strLen; ++i2) {
          var lowerCode = lowerCodes[i2] = lower.charCodeAt(i2);
          if (lowerCode === 32) {
            containsSpace = true;
            continue;
          }
          var bit = lowerCode >= 97 && lowerCode <= 122 ? lowerCode - 97 : lowerCode >= 48 && lowerCode <= 57 ? 26 : lowerCode <= 127 ? 30 : 31;
          bitflags |= 1 << bit;
        }
        return { lowerCodes, bitflags, containsSpace, _lower: lower };
      };
      var prepareBeginningIndexes = (target) => {
        var targetLen = target.length;
        var beginningIndexes = [];
        var beginningIndexesLen = 0;
        var wasUpper = false;
        var wasAlphanum = false;
        for (var i2 = 0; i2 < targetLen; ++i2) {
          var targetCode = target.charCodeAt(i2);
          var isUpper = targetCode >= 65 && targetCode <= 90;
          var isAlphanum = isUpper || targetCode >= 97 && targetCode <= 122 || targetCode >= 48 && targetCode <= 57;
          var isBeginning = isUpper && !wasUpper || !wasAlphanum || !isAlphanum;
          wasUpper = isUpper;
          wasAlphanum = isAlphanum;
          if (isBeginning) beginningIndexes[beginningIndexesLen++] = i2;
        }
        return beginningIndexes;
      };
      var prepareNextBeginningIndexes = (target) => {
        target = remove_accents(target);
        var targetLen = target.length;
        var beginningIndexes = prepareBeginningIndexes(target);
        var nextBeginningIndexes = [];
        var lastIsBeginning = beginningIndexes[0];
        var lastIsBeginningI = 0;
        for (var i2 = 0; i2 < targetLen; ++i2) {
          if (lastIsBeginning > i2) {
            nextBeginningIndexes[i2] = lastIsBeginning;
          } else {
            lastIsBeginning = beginningIndexes[++lastIsBeginningI];
            nextBeginningIndexes[i2] = lastIsBeginning === void 0 ? targetLen : lastIsBeginning;
          }
        }
        return nextBeginningIndexes;
      };
      var preparedCache = /* @__PURE__ */ new Map();
      var preparedSearchCache = /* @__PURE__ */ new Map();
      var matchesSimple = [];
      var matchesStrict = [];
      var nextBeginningIndexesChanges = [];
      var keysSpacesBestScores = [];
      var allowPartialMatchScores = [];
      var tmpTargets = [];
      var tmpResults = [];
      var getValue = (obj, prop) => {
        var tmp = obj[prop];
        if (tmp !== void 0) return tmp;
        if (typeof prop === "function") return prop(obj);
        var segs = prop;
        if (!Array.isArray(prop)) segs = prop.split(".");
        var len = segs.length;
        var i2 = -1;
        while (obj && ++i2 < len) obj = obj[segs[i2]];
        return obj;
      };
      var isPrepared = (x) => {
        return typeof x === "object" && typeof x._bitflags === "number";
      };
      var INFINITY = Infinity;
      var NEGATIVE_INFINITY = -INFINITY;
      var noResults = [];
      noResults.total = 0;
      var NULL = null;
      var noTarget = prepare("");
      var fastpriorityqueue = (r) => {
        var e = [], o2 = 0, a = {}, v = (r2) => {
          for (var a2 = 0, v2 = e[a2], c = 1; c < o2; ) {
            var s = c + 1;
            a2 = c, s < o2 && e[s]._score < e[c]._score && (a2 = s), e[a2 - 1 >> 1] = e[a2], c = 1 + (a2 << 1);
          }
          for (var f = a2 - 1 >> 1; a2 > 0 && v2._score < e[f]._score; f = (a2 = f) - 1 >> 1) e[a2] = e[f];
          e[a2] = v2;
        };
        return a.add = ((r2) => {
          var a2 = o2;
          e[o2++] = r2;
          for (var v2 = a2 - 1 >> 1; a2 > 0 && r2._score < e[v2]._score; v2 = (a2 = v2) - 1 >> 1) e[a2] = e[v2];
          e[a2] = r2;
        }), a.poll = ((r2) => {
          if (0 !== o2) {
            var a2 = e[0];
            return e[0] = e[--o2], v(), a2;
          }
        }), a.peek = ((r2) => {
          if (0 !== o2) return e[0];
        }), a.replaceTop = ((r2) => {
          e[0] = r2, v();
        }), a;
      };
      var q = fastpriorityqueue();
      return { "single": single, "go": go, "prepare": prepare, "cleanup": cleanup };
    });
  })(fuzzysort$2);
  return fuzzysort$2.exports;
}
var fuzzysortExports = requireFuzzysort();
const fuzzysort = /* @__PURE__ */ getDefaultExportFromCjs(fuzzysortExports);
function createControllableSignal(props) {
  const [uncontrolledSignal, setUncontrolledSignal] = createSignal(props.initialValue);
  const isControlled = () => props.value?.() !== void 0;
  const value = () => isControlled() ? props.value?.() : uncontrolledSignal();
  const setValue = (next) => {
    return untrack(() => {
      let nextValue;
      if (typeof next === "function") {
        nextValue = next(value());
      } else {
        nextValue = next;
      }
      if (!Object.is(nextValue, value())) {
        if (!isControlled()) {
          setUncontrolledSignal(nextValue);
        }
        props.onChange?.(nextValue);
      }
      return nextValue;
    });
  };
  return [value, setValue];
}
var controllableSignal_default = createControllableSignal;
var createList = (props) => {
  const defaultedProps = mergeProps({
    initialActive: null,
    orientation: "vertical",
    loop: true,
    textDirection: "ltr",
    handleTab: true,
    vimMode: false,
    vimKeys: {
      up: "k",
      down: "j",
      right: "l",
      left: "h"
    }
  }, props);
  const [active, setActive] = controllableSignal_default({
    initialValue: defaultedProps.initialActive,
    onChange: defaultedProps.onActiveChange
  });
  const nextKeys = () => {
    const vimKeys = access(defaultedProps.vimKeys);
    let arrowKey;
    let vimKey;
    if (access(defaultedProps.orientation) === "vertical") {
      arrowKey = "arrowdown";
      vimKey = vimKeys.down;
    } else if (access(defaultedProps.textDirection) === "ltr") {
      arrowKey = "arrowright";
      vimKey = vimKeys.right;
    } else {
      arrowKey = "arrowleft";
      vimKey = vimKeys.left;
    }
    return access(defaultedProps.vimMode) ? [arrowKey, vimKey] : [arrowKey];
  };
  const previousKeys = () => {
    const vimKeys = access(defaultedProps.vimKeys);
    let arrowKey;
    let vimKey;
    if (access(defaultedProps.orientation) === "vertical") {
      arrowKey = "arrowup";
      vimKey = vimKeys.up;
    } else if (access(defaultedProps.textDirection) === "ltr") {
      arrowKey = "arrowleft";
      vimKey = vimKeys.left;
    } else {
      arrowKey = "arrowright";
      vimKey = vimKeys.right;
    }
    return access(defaultedProps.vimMode) ? [arrowKey, vimKey] : [arrowKey];
  };
  const onKeyDown = (event) => {
    const eventKey = event.key.toLowerCase();
    const _items = access(defaultedProps.items);
    if (_items.length === 0) return;
    const _itemCount = _items.length;
    const _active = active();
    const _activeIndex = _active !== null ? _items.indexOf(_active) : null;
    if (nextKeys().includes(eventKey)) {
      event.preventDefault();
      if (_activeIndex === _itemCount - 1) {
        if (access(defaultedProps.loop)) {
          setActive(() => _items[0]);
        }
      } else {
        setActive(() => _items[_activeIndex !== null ? _activeIndex + 1 : 0]);
      }
    } else if (previousKeys().includes(eventKey)) {
      event.preventDefault();
      if (_activeIndex === 0) {
        if (access(defaultedProps.loop)) {
          setActive(() => _items[_itemCount - 1]);
        }
      } else {
        setActive(() => _items[_activeIndex !== null ? _activeIndex - 1 : _itemCount - 1]);
      }
    } else if (eventKey === "home") {
      event.preventDefault();
      setActive(() => _items[0]);
    } else if (eventKey === "end") {
      event.preventDefault();
      setActive(() => _items[_itemCount - 1]);
    } else if (access(defaultedProps.handleTab) && _activeIndex !== null) {
      if (eventKey === "tab" && !event.shiftKey && _activeIndex < _itemCount - 1) {
        event.preventDefault();
        setActive(() => _items[_activeIndex + 1]);
      }
      if (eventKey === "tab" && event.shiftKey && _activeIndex > 0) {
        event.preventDefault();
        setActive(() => _items[_activeIndex - 1]);
      }
    }
  };
  return {
    active,
    setActive,
    onKeyDown
  };
};
var list_default = createList;
function useFilteredList(props) {
  const [store, setStore] = createStore({
    filter: ""
  });
  const empty = [];
  const [grouped, {
    refetch
  }] = createResource(() => ({
    filter: store.filter,
    items: typeof props.items === "function" ? props.items(store.filter) : props.items
  }), async ({
    filter,
    items
  }) => {
    const query = filter ?? "";
    const needle = query.toLowerCase();
    const all = await Promise.resolve(items) || [];
    const result = C(all, (x) => {
      if (!needle) return x;
      if (!props.filterKeys && Array.isArray(x) && x.every((e) => typeof e === "string")) {
        return fuzzysort.go(needle, x).map((x2) => x2.target);
      }
      return fuzzysort.go(needle, x, {
        keys: props.filterKeys
      }).map((x2) => x2.obj);
    }, i((x) => props.groupBy ? props.groupBy(x) : ""), t(), m(([k, v]) => ({
      category: k,
      items: props.sortBy ? v.sort(props.sortBy) : v
    })), (groups) => props.sortGroupsBy ? groups.sort(props.sortGroupsBy) : groups);
    return result;
  }, {
    initialValue: empty
  });
  const flat = createMemo(() => {
    return C(grouped.latest || [], u((x) => x.items));
  });
  function initialActive() {
    if (props.noInitialSelection) return "";
    if (props.current) return props.key(props.current);
    const items = flat();
    if (items.length === 0) return "";
    return props.key(items[0]);
  }
  const list = list_default({
    items: () => flat().map(props.key),
    initialActive: initialActive(),
    loop: true
  });
  const reset = () => {
    if (props.noInitialSelection) {
      list.setActive("");
      return;
    }
    const all = flat();
    if (all.length === 0) return;
    list.setActive(props.key(all[0]));
  };
  const onKeyDown = (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      const selectedIndex = flat().findIndex((x) => props.key(x) === list.active());
      const selected = flat()[selectedIndex];
      if (selected) props.onSelect?.(selected, selectedIndex);
    } else if (event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
      if (event.key === "n" || event.key === "p") {
        event.preventDefault();
        const navEvent = new KeyboardEvent("keydown", {
          key: event.key === "n" ? "ArrowDown" : "ArrowUp",
          bubbles: true
        });
        list.onKeyDown(navEvent);
      }
    } else {
      if (event.altKey || event.metaKey) return;
      list.onKeyDown(event);
    }
  };
  createEffect(on(grouped, () => {
    reset();
  }));
  const onInput = (value) => {
    setStore("filter", value);
  };
  return {
    grouped,
    filter: () => store.filter,
    flat,
    reset,
    refetch,
    clear: () => setStore("filter", ""),
    onKeyDown,
    onInput,
    active: list.active,
    setActive: list.setActive
  };
}
var _tmpl$ = /* @__PURE__ */ template(`<div data-slot=list-item-add>`), _tmpl$2 = /* @__PURE__ */ template(`<div data-slot=list-header>`), _tmpl$3 = /* @__PURE__ */ template(`<span>`), _tmpl$4 = /* @__PURE__ */ template(`<span data-slot=list-filter>&quot;<!>&quot;`), _tmpl$5 = /* @__PURE__ */ template(`<div data-slot=list-search-wrapper><div data-slot=list-search><div data-slot=list-search-container>`), _tmpl$6 = /* @__PURE__ */ template(`<div data-slot=list-group><div data-slot=list-items>`), _tmpl$7 = /* @__PURE__ */ template(`<div data-component=list><div data-slot=list-scroll>`), _tmpl$8 = /* @__PURE__ */ template(`<div data-slot=list-empty-state><div data-slot=list-message>`), _tmpl$9 = /* @__PURE__ */ template(`<span data-slot=list-item-selected-icon>`), _tmpl$0 = /* @__PURE__ */ template(`<button data-slot=list-item type=button>`), _tmpl$1 = /* @__PURE__ */ template(`<span data-slot=list-item-active-icon>`), _tmpl$10 = /* @__PURE__ */ template(`<span data-slot=list-item-divider>`);
function findByKey(container, key) {
  const nodes = container.querySelectorAll('[data-slot="list-item"][data-key]');
  for (const node of nodes) {
    if (node.getAttribute("data-key") === key) return node;
  }
}
function List(props) {
  const i18n = useI18n();
  let inputRef;
  const [store, setStore] = createStore({
    mouseActive: false,
    scrollRef: void 0,
    internalFilter: ""
  });
  const scrollRef = () => store.scrollRef;
  const setScrollRef = (el) => setStore("scrollRef", el);
  const internalFilter = () => store.internalFilter;
  const setInternalFilter = (value) => setStore("internalFilter", value);
  const scrollIntoView = (container, node, block) => {
    const containerRect = container.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    const top = nodeRect.top - containerRect.top + container.scrollTop;
    top + nodeRect.height;
    const viewTop = container.scrollTop;
    viewTop + container.clientHeight;
    const target = top - container.clientHeight / 2 + nodeRect.height / 2;
    const max = Math.max(0, container.scrollHeight - container.clientHeight);
    container.scrollTop = Math.max(0, Math.min(target, max));
  };
  const {
    filter,
    grouped,
    flat,
    active,
    setActive,
    onKeyDown,
    onInput,
    refetch
  } = useFilteredList(props);
  const searchProps = () => typeof props.search === "object" ? props.search : {};
  const searchAction = () => searchProps().action;
  const addProps = () => props.add;
  const showAdd = () => !!addProps();
  const moved = (event) => event.movementX !== 0 || event.movementY !== 0;
  const applyFilter = (value, options) => {
    const prev = filter();
    setInternalFilter(value);
    onInput(value);
    props.onFilter?.(value);
    if (!options?.ref) return;
    if (prev === value) {
      void refetch();
      return;
    }
    queueMicrotask(() => refetch());
  };
  createEffect(() => {
    if (props.filter === void 0) return;
    if (props.filter === internalFilter()) return;
    setInternalFilter(props.filter);
    onInput(props.filter);
  });
  createEffect(on(filter, () => {
    scrollRef()?.scrollTo(0, 0);
  }, {
    defer: true
  }));
  createEffect(() => {
    const scroll = scrollRef();
    if (!scroll) return;
    if (!props.current) return;
    const key = props.key(props.current);
    requestAnimationFrame(() => {
      const element = findByKey(scroll, key);
      if (!element) return;
      scrollIntoView(scroll, element);
    });
  });
  createEffect(() => {
    const all = flat();
    if (store.mouseActive || all.length === 0) return;
    const scroll = scrollRef();
    if (!scroll) return;
    if (active() === props.key(all[0])) {
      scroll.scrollTo(0, 0);
      return;
    }
    const key = active();
    if (!key) return;
    const element = findByKey(scroll, key);
    if (!element) return;
    scrollIntoView(scroll, element);
  });
  createEffect(() => {
    const all = flat();
    const current = active();
    const item = all.find((x) => props.key(x) === current);
    props.onMove?.(item);
  });
  const handleSelect = (item, index) => {
    props.onSelect?.(item, index);
  };
  const handleKey = (e) => {
    setStore("mouseActive", false);
    if (e.key === "Escape") return;
    const all = flat();
    const selected = all.find((x) => props.key(x) === active());
    const index = selected ? all.indexOf(selected) : -1;
    props.onKeyEvent?.(e, selected);
    if (e.defaultPrevented) return;
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      if (selected) handleSelect(selected, index);
    } else if (props.search) {
      if (e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && (e.key === "n" || e.key === "p")) {
        onKeyDown(e);
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        onKeyDown(e);
      }
    } else {
      onKeyDown(e);
    }
  };
  props.ref?.({
    onKeyDown: handleKey,
    setScrollRef,
    setFilter: (value) => applyFilter(value, {
      ref: true
    })
  });
  const renderAdd = () => {
    const add = addProps();
    if (!add) return null;
    return (() => {
      var _el$ = _tmpl$();
      insert(_el$, () => add.render());
      createRenderEffect((_$p) => classList(_el$, {
        [add.class ?? ""]: !!add.class
      }, _$p));
      return _el$;
    })();
  };
  function GroupHeader(groupProps) {
    const [state, setState] = createStore({
      stuck: false,
      header: void 0
    });
    createEffect(() => {
      const scroll = scrollRef();
      const node = state.header;
      if (!scroll || !node) return;
      const handler = () => {
        const rect = node.getBoundingClientRect();
        const scrollRect = scroll.getBoundingClientRect();
        setState("stuck", rect.top <= scrollRect.top + 1 && scroll.scrollTop > 0);
      };
      makeEventListener(scroll, "scroll", handler, {
        passive: true
      });
      handler();
    });
    return (() => {
      var _el$2 = _tmpl$2();
      use((el) => setState("header", el), _el$2);
      insert(_el$2, () => props.groupHeader?.(groupProps.group) ?? groupProps.group.category);
      createRenderEffect(() => setAttribute(_el$2, "data-stuck", state.stuck));
      return _el$2;
    })();
  }
  const emptyMessage = () => {
    if (grouped.loading) return props.loadingMessage ?? i18n.t("ui.list.loading");
    if (props.emptyMessage) return props.emptyMessage;
    const query = filter();
    if (!query) return i18n.t("ui.list.empty");
    const suffix = i18n.t("ui.list.emptyWithFilter.suffix");
    return [(() => {
      var _el$3 = _tmpl$3();
      insert(_el$3, () => i18n.t("ui.list.emptyWithFilter.prefix"));
      return _el$3;
    })(), (() => {
      var _el$4 = _tmpl$4(), _el$5 = _el$4.firstChild, _el$7 = _el$5.nextSibling;
      _el$7.nextSibling;
      insert(_el$4, query, _el$7);
      return _el$4;
    })(), createComponent(Show, {
      when: suffix,
      get children() {
        var _el$8 = _tmpl$3();
        insert(_el$8, suffix);
        return _el$8;
      }
    })];
  };
  return (() => {
    var _el$9 = _tmpl$7(), _el$11 = _el$9.firstChild;
    insert(_el$9, createComponent(Show, {
      get when() {
        return !!props.search;
      },
      get children() {
        var _el$0 = _tmpl$5(), _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild;
        _el$1.$$pointerdown = (event) => {
          const container = event.currentTarget;
          if (!(container instanceof HTMLElement)) return;
          const node = container.querySelector("input, textarea");
          const input = node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement ? node : inputRef;
          input?.focus();
          event.stopPropagation();
        };
        insert(_el$10, createComponent(Show, {
          get when() {
            return !searchProps().hideIcon;
          },
          get children() {
            return createComponent(Icon, {
              name: "magnifying-glass"
            });
          }
        }), null);
        insert(_el$10, createComponent(TextField, {
          get autofocus() {
            return searchProps().autofocus;
          },
          variant: "ghost",
          "data-slot": "list-search-input",
          type: "text",
          ref: (el) => {
            inputRef = el;
          },
          get value() {
            return internalFilter();
          },
          onChange: (value) => applyFilter(value),
          onKeyDown: handleKey,
          get placeholder() {
            return searchProps().placeholder;
          },
          spellcheck: false,
          autocorrect: "off",
          autocomplete: "off",
          autocapitalize: "off"
        }), null);
        insert(_el$1, createComponent(Show, {
          get when() {
            return internalFilter();
          },
          get children() {
            return createComponent(IconButton, {
              icon: "circle-x",
              variant: "ghost",
              onClick: () => {
                setInternalFilter("");
                queueMicrotask(() => inputRef?.focus());
              },
              get ["aria-label"]() {
                return i18n.t("ui.list.clearFilter");
              }
            });
          }
        }), null);
        insert(_el$0, searchAction, null);
        createRenderEffect((_$p) => classList(_el$1, {
          [searchProps().class ?? ""]: !!searchProps().class
        }, _$p));
        return _el$0;
      }
    }), _el$11);
    use(setScrollRef, _el$11);
    insert(_el$11, createComponent(Show, {
      get when() {
        return flat().length > 0 || showAdd();
      },
      get fallback() {
        return (() => {
          var _el$14 = _tmpl$8(), _el$15 = _el$14.firstChild;
          insert(_el$15, emptyMessage);
          return _el$14;
        })();
      },
      get children() {
        return [createComponent(For, {
          get each() {
            return grouped.latest;
          },
          children: (group, groupIndex) => {
            const isLastGroup = () => groupIndex() === grouped.latest.length - 1;
            return (() => {
              var _el$16 = _tmpl$6(), _el$17 = _el$16.firstChild;
              insert(_el$16, createComponent(Show, {
                get when() {
                  return group.category;
                },
                get children() {
                  return createComponent(GroupHeader, {
                    group
                  });
                }
              }), _el$17);
              insert(_el$17, createComponent(For, {
                get each() {
                  return group.items;
                },
                children: (item, i2) => {
                  const node = (() => {
                    var _el$18 = _tmpl$0();
                    _el$18.addEventListener("mouseleave", () => {
                      if (!store.mouseActive) return;
                      setActive(null);
                    });
                    _el$18.$$mousemove = (event) => {
                      if (!moved(event)) return;
                      setStore("mouseActive", true);
                      setActive(props.key(item));
                    };
                    _el$18.$$keydown = handleKey;
                    _el$18.$$click = () => handleSelect(item, i2());
                    insert(_el$18, () => props.children(item), null);
                    insert(_el$18, createComponent(Show, {
                      get when() {
                        return item === props.current;
                      },
                      get children() {
                        var _el$19 = _tmpl$9();
                        insert(_el$19, createComponent(Icon, {
                          name: "check-small"
                        }));
                        return _el$19;
                      }
                    }), null);
                    insert(_el$18, createComponent(Show, {
                      get when() {
                        return props.activeIcon;
                      },
                      children: (icon) => (() => {
                        var _el$20 = _tmpl$1();
                        insert(_el$20, createComponent(Icon, {
                          get name() {
                            return icon();
                          }
                        }));
                        return _el$20;
                      })()
                    }), null);
                    insert(_el$18, (() => {
                      var _c$ = memo(() => !!(props.divider && (i2() !== group.items.length - 1 || showAdd() && isLastGroup())));
                      return () => _c$() && _tmpl$10();
                    })(), null);
                    createRenderEffect((_p$) => {
                      var _v$ = props.key(item), _v$2 = props.key(item) === active(), _v$3 = item === props.current;
                      _v$ !== _p$.e && setAttribute(_el$18, "data-key", _p$.e = _v$);
                      _v$2 !== _p$.t && setAttribute(_el$18, "data-active", _p$.t = _v$2);
                      _v$3 !== _p$.a && setAttribute(_el$18, "data-selected", _p$.a = _v$3);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    });
                    return _el$18;
                  })();
                  if (props.itemWrapper) return props.itemWrapper(item, node);
                  return node;
                }
              }), null);
              insert(_el$17, createComponent(Show, {
                get when() {
                  return memo(() => !!showAdd())() && isLastGroup();
                },
                get children() {
                  return renderAdd();
                }
              }), null);
              return _el$16;
            })();
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => grouped.latest.length === 0)() && showAdd();
          },
          get children() {
            var _el$12 = _tmpl$6(), _el$13 = _el$12.firstChild;
            insert(_el$13, renderAdd);
            return _el$12;
          }
        })];
      }
    }));
    createRenderEffect((_$p) => classList(_el$9, {
      [props.class ?? ""]: !!props.class
    }, _$p));
    return _el$9;
  })();
}
delegateEvents(["pointerdown", "click", "keydown", "mousemove"]);
export {
  List as L,
  fuzzysort as f,
  m,
  t,
  useFilteredList as u
};
//# sourceMappingURL=list-cg6dSvKU.js.map
