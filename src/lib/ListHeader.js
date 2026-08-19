import React, { Component } from 'react'
import PropTypes from 'prop-types'

const getRenderableText = (value) => (typeof value === 'string' || typeof value === 'number' ? value : null)

export default class ListHeader extends Component {
  static propTypes = {
    header: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    styles: PropTypes.object.isRequired
  }

  render () {
    const { header, styles } = this.props
    return (
      <div ref='followWrap'>
        <div ref='header' style={styles}>{getRenderableText(header)}</div>
      </div>
    )
  }
}
